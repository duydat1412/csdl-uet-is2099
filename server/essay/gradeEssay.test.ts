import { afterEach, describe, expect, it, vi } from 'vitest';
import { CNXHKH_QUESTIONS } from '../../src/courses/cnxhkh/questions';
import type { EssayQuestion } from '../../src/domain/essay/types';
import { createGradeEssayHandler } from './gradeEssay';
import { assessWithGroq } from './groq';

function getQ5(): EssayQuestion {
  const q5 = CNXHKH_QUESTIONS.find((q) => q.id === 'cnxhkh-q05');
  if (!q5) throw new Error('Expected cnxhkh-q05 fixture');
  return q5;
}

function makeAllMetAssessments(question: EssayQuestion, evidence: string | null) {
  return {
    criteria: question.criteria.map((c) => ({
      criterionId: c.id,
      level: 'met',
      feedback: 'Đạt yêu cầu nội dung.',
      evidence: c.kind === 'content' ? evidence : null,
    })),
  };
}

describe('createGradeEssayHandler', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('returns 200 with server-computed totalUnits and matches rubricVersion', async () => {
    const q5 = getQ5();
    const answer =
      'Nền dân chủ XHCN đặt dưới sự lãnh đạo duy nhất của Đảng Cộng sản, quyền lực thuộc về nhân dân. Ở Việt Nam, Nhà nước pháp quyền XHCN của dân, do dân, vì dân dựa trên Hiến pháp.';
    const assess = vi.fn().mockResolvedValue(
      makeAllMetAssessments(q5, 'quyền lực thuộc về nhân dân'),
    );

    const handler = createGradeEssayHandler({
      enabled: true,
      getQuestion: (id) => (id === q5.id ? q5 : undefined),
      assess,
    });

    const res = await handler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: q5.id,
          rubricVersion: q5.rubricVersion,
          answer,
        }),
      }),
    );

    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok: boolean; grade: { totalUnits: number; rubricVersion: string; source: string } };
    expect(json.ok).toBe(true);
    expect(json.grade.totalUnits).toBe(1000);
    expect(json.grade.rubricVersion).toBe(q5.rubricVersion);
    expect(json.grade.source).toBe('groq');
    expect(assess).toHaveBeenCalledTimes(1);
  });

  it('returns 405, 400, 409, and 413 with zero provider calls for invalid requests', async () => {
    const q5 = getQ5();
    const assess = vi.fn();
    const handler = createGradeEssayHandler({
      enabled: true,
      getQuestion: (id) => (id === q5.id ? q5 : undefined),
      assess,
    });

    // 405 Method Not Allowed
    const getRes = await handler(new Request('http://localhost/api/grade-essay', { method: 'GET' }));
    expect(getRes.status).toBe(405);
    expect(await getRes.json()).toMatchObject({ ok: false, code: 'method_not_allowed' });

    // 400 Invalid JSON
    const badJsonRes = await handler(
      new Request('http://localhost/api/grade-essay', { method: 'POST', body: '{bad' }),
    );
    expect(badJsonRes.status).toBe(400);
    expect(await badJsonRes.json()).toMatchObject({ ok: false, code: 'invalid_request' });

    // 400 Unknown questionId
    const unknownQRes = await handler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({ questionId: 'missing', rubricVersion: 'v1', answer: 'abc' }),
      }),
    );
    expect(unknownQRes.status).toBe(400);
    expect(await unknownQRes.json()).toMatchObject({ ok: false, code: 'invalid_request' });

    // 400 Invalid field types or blank answer
    const blankRes = await handler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({ questionId: q5.id, rubricVersion: q5.rubricVersion, answer: '   \n  ' }),
      }),
    );
    expect(blankRes.status).toBe(400);
    expect(await blankRes.json()).toMatchObject({ ok: false, code: 'invalid_request' });

    // 409 Stale rubricVersion
    const staleRes = await handler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({ questionId: q5.id, rubricVersion: 'old-version', answer: 'Noi dung hop le' }),
      }),
    );
    expect(staleRes.status).toBe(409);
    expect(await staleRes.json()).toMatchObject({ ok: false, code: 'stale_rubric' });

    // 413 > 12000 Unicode code points (each 4-byte emoji is 2 UTF-16 code units, 1 code point; 12001 'a' > 12000)
    const tooLongCodePoints = 'a'.repeat(12001);
    const longAnswerRes = await handler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({ questionId: q5.id, rubricVersion: q5.rubricVersion, answer: tooLongCodePoints }),
      }),
    );
    expect(longAnswerRes.status).toBe(413);
    expect(await longAnswerRes.json()).toMatchObject({ ok: false, code: 'too_large' });

    // 413 > 64 KiB body even without Content-Length header
    const streamBody = new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('x'.repeat(65 * 1024 + 10)));
        controller.close();
      },
    });
    const bigStreamReq = new Request('http://localhost/api/grade-essay', {
      method: 'POST',
      body: streamBody,
      duplex: 'half',
    } as RequestInit);
    const bigStreamRes = await handler(bigStreamReq);
    expect(bigStreamRes.status).toBe(413);
    expect(await bigStreamRes.json()).toMatchObject({ ok: false, code: 'too_large' });

    expect(assess).toHaveBeenCalledTimes(0);
  });

  it('handles 503 disabled, 429 rate_limited, 504 timeout after 20s, and 502 invalid/fabricated evidence', async () => {
    const q5 = getQ5();
    const disabledHandler = createGradeEssayHandler({
      enabled: false,
      getQuestion: () => q5,
      assess: vi.fn(),
    });
    const disabledRes = await disabledHandler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({ questionId: q5.id, rubricVersion: q5.rubricVersion, answer: 'abc' }),
      }),
    );
    expect(disabledRes.status).toBe(503);
    expect(await disabledRes.json()).toMatchObject({ ok: false, code: 'unavailable' });

    // 429 rate_limited
    const rateLimitedHandler = createGradeEssayHandler({
      enabled: true,
      getQuestion: () => q5,
      assess: vi.fn().mockRejectedValue(Object.assign(new Error('rate limit'), { status: 429 })),
    });
    const rlRes = await rateLimitedHandler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({ questionId: q5.id, rubricVersion: q5.rubricVersion, answer: 'abc' }),
      }),
    );
    expect(rlRes.status).toBe(429);
    expect(await rlRes.json()).toMatchObject({ ok: false, code: 'rate_limited' });

    // 502 duplicate criterion ID or quote not in answer
    const dupIdHandler = createGradeEssayHandler({
      enabled: true,
      getQuestion: () => q5,
      assess: vi.fn().mockResolvedValue({
        criteria: [
          ...makeAllMetAssessments(q5, null).criteria.slice(0, -1),
          {
            criterionId: q5.criteria[0].id,
            level: 'met',
            feedback: 'dup',
            evidence: null,
          },
        ],
      }),
    });
    const dupRes = await dupIdHandler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({ questionId: q5.id, rubricVersion: q5.rubricVersion, answer: 'abc' }),
      }),
    );
    expect(dupRes.status).toBe(502);
    expect(await dupRes.json()).toMatchObject({ ok: false, code: 'provider_error' });

    const fakeQuoteHandler = createGradeEssayHandler({
      enabled: true,
      getQuestion: () => q5,
      assess: vi.fn().mockResolvedValue(
        makeAllMetAssessments(q5, 'Câu này hoàn toàn không tồn tại trong bài làm'),
      ),
    });
    const fakeQuoteRes = await fakeQuoteHandler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({ questionId: q5.id, rubricVersion: q5.rubricVersion, answer: 'Bài làm ngắn gọn.' }),
      }),
    );
    expect(fakeQuoteRes.status).toBe(502);
    expect(await fakeQuoteRes.json()).toMatchObject({ ok: false, code: 'provider_error' });

    // 504 timeout after 20s using fake timers
    vi.useFakeTimers();
    const hangingHandler = createGradeEssayHandler({
      enabled: true,
      getQuestion: () => q5,
      assess: ({ signal }) =>
        new Promise((_resolve, reject) => {
          signal.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'));
          });
        }),
    });
    const pendingPromise = hangingHandler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({ questionId: q5.id, rubricVersion: q5.rubricVersion, answer: 'Bài làm chờ timeout.' }),
      }),
    );
    await vi.advanceTimersByTimeAsync(20_000);
    const timeoutRes = await pendingPromise;
    expect(timeoutRes.status).toBe(504);
    expect(await timeoutRes.json()).toMatchObject({ ok: false, code: 'timeout' });
  });
});

describe('assessWithGroq', () => {
  it('sends strict json_schema payload with only question, rubric, and student answer using server key', async () => {
    const q5 = getQ5();
    const fetchSpy = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify(makeAllMetAssessments(q5, null)),
              },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const answer = 'Bài làm của sinh viên về dân chủ XHCN và Nhà nước pháp quyền.';
    const result = await assessWithGroq({
      question: q5,
      answer,
      signal: new AbortController().signal,
      apiKey: 'gsk_server_secret_test',
      modelId: 'openai/gpt-oss-20b',
      fetchFn: fetchSpy,
    });

    expect(result).toHaveProperty('criteria');
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://api.groq.com/openai/v1/chat/completions');
    expect((init.headers as Record<string, string>).Authorization).toBe(
      'Bearer gsk_server_secret_test',
    );

    const parsedBody = JSON.parse(String(init.body)) as {
      model: string;
      response_format: { type: string; json_schema: { strict: boolean } };
      messages: Array<{ role: string; content: string }>;
    };
    expect(parsedBody.model).toBe('openai/gpt-oss-20b');
    expect(parsedBody.response_format.type).toBe('json_schema');
    expect(parsedBody.response_format.json_schema.strict).toBe(true);

    const joinedMessages = parsedBody.messages.map((m) => m.content).join('\n');
    expect(joinedMessages).toContain(q5.prompt);
    expect(joinedMessages).toContain(q5.criteria[0].description);
    expect(joinedMessages).toContain(answer);
    expect(joinedMessages).not.toContain('gsk_server_secret_test');
    expect(joinedMessages).not.toContain('Copy of ÔN TẬP');
  });

  it('maps Groq HTTP 400 rate_limit_exceeded payload to 429 rate_limited via createGradeEssayHandler', async () => {
    const q5 = getQ5();
    const handler = createGradeEssayHandler({
      enabled: true,
      getQuestion: () => q5,
      assess: ({ question, answer, signal }) =>
        assessWithGroq({
          question,
          answer,
          signal,
          apiKey: 'gsk_server_secret_test',
          fetchFn: vi.fn().mockResolvedValue(
            new Response(
              JSON.stringify({
                error: {
                  message: 'Rate limit reached on tokens per minute (TPM)',
                  type: 'tokens',
                  code: 'rate_limit_exceeded',
                },
              }),
              { status: 400, headers: { 'Content-Type': 'application/json' } },
            ),
          ),
        }),
    });

    const res = await handler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({
          questionId: q5.id,
          rubricVersion: q5.rubricVersion,
          answer: 'Bài viết thử nghiệm giới hạn TPM.',
        }),
      }),
    );

    expect(res.status).toBe(429);
    expect(await res.json()).toMatchObject({ ok: false, code: 'rate_limited' });
  });

  it('supports per-block grading when blockId is supplied, filtering criteria and rejecting unknown blockId', async () => {
    const q5 = getQ5();
    const block = q5.blocks[0];
    const blockCriteria = q5.criteria.filter((c) => c.blockIds.includes(block.id));
    const expectedMax = blockCriteria.reduce((s, c) => s + c.metUnits, 0);

    const assess = vi.fn().mockResolvedValue({
      criteria: blockCriteria.map((c) => ({
        criterionId: c.id,
        level: 'met',
        feedback: 'Đạt đủ ý của khối.',
        evidence: null,
      })),
    });

    const handler = createGradeEssayHandler({
      enabled: true,
      getQuestion: (id) => (id === q5.id ? q5 : undefined),
      assess,
    });

    const okRes = await handler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({
          questionId: q5.id,
          blockId: block.id,
          rubricVersion: q5.rubricVersion,
          answer: 'Đảng Cộng sản lãnh đạo duy nhất, quyền lực của nhân dân.',
        }),
      }),
    );

    expect(okRes.status).toBe(200);
    const okJson = (await okRes.json()) as {
      ok: boolean;
      grade: { blockId?: string; totalUnits: number; maxUnits?: number; criteria: unknown[] };
    };
    expect(okJson.ok).toBe(true);
    expect(okJson.grade.blockId).toBe(block.id);
    expect(okJson.grade.totalUnits).toBe(expectedMax);
    expect(okJson.grade.maxUnits).toBe(expectedMax);
    expect(okJson.grade.criteria).toHaveLength(blockCriteria.length);

    // Unknown blockId returns 400 with 0 provider calls
    const badBlockRes = await handler(
      new Request('http://localhost/api/grade-essay', {
        method: 'POST',
        body: JSON.stringify({
          questionId: q5.id,
          blockId: 'nonexistent-block',
          rubricVersion: q5.rubricVersion,
          answer: 'Nội dung bất kỳ.',
        }),
      }),
    );
    expect(badBlockRes.status).toBe(400);
    expect(assess).toHaveBeenCalledTimes(1);
  });
});
