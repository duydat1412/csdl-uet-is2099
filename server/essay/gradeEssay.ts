import {
  ESSAY_RUBRIC_TOTAL_UNITS,
  getCriteriaForBlock,
  isValidRubricLevel,
  normalizeUnicodeText,
  scoreBlockRubric,
  scoreRubric,
} from '../../src/domain/essay/rubric.js';
import type {
  CriterionAssessment,
  EssayGrade,
  EssayQuestion,
  GradeEssayErrorCode,
} from '../../src/domain/essay/types';

export const MAX_REQUEST_BODY_BYTES = 64 * 1024;
export const MAX_ANSWER_CODE_POINTS = 12_000;
export const UPSTREAM_TIMEOUT_MS = 20_000;

export type AssessEssayFn = (input: {
  question: EssayQuestion;
  blockId?: string;
  answer: string;
  signal: AbortSignal;
}) => Promise<unknown>;

export interface CreateGradeEssayHandlerDeps {
  getQuestion: (questionId: string) => EssayQuestion | undefined;
  assess: AssessEssayFn;
  enabled: boolean;
  timeoutMs?: number;
}

class BodyTooLargeError extends Error {
  constructor() {
    super('Request body exceeds limit.');
    this.name = 'BodyTooLargeError';
  }
}

function jsonResponse(
  status: number,
  body: { ok: true; grade: EssayGrade } | { ok: false; code: GradeEssayErrorCode; message?: string },
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function errorResponse(
  status: number,
  code: GradeEssayErrorCode,
  message?: string,
): Response {
  return jsonResponse(status, { ok: false, code, ...(message ? { message } : {}) });
}

async function readBoundedUtf8Body(request: Request, maxBytes: number): Promise<string> {
  const declaredLenHeader = request.headers.get('content-length');
  if (declaredLenHeader !== null) {
    const parsedLen = Number(declaredLenHeader);
    if (Number.isFinite(parsedLen) && parsedLen > maxBytes) {
      throw new BodyTooLargeError();
    }
  }

  if (request.body && typeof request.body.getReader === 'function') {
    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value) continue;
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel().catch(() => {});
          throw new BodyTooLargeError();
        }
        chunks.push(value);
      }
    } catch (err) {
      if (err instanceof BodyTooLargeError) throw err;
      throw err;
    }

    const merged = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return new TextDecoder('utf-8').decode(merged);
  }

  const buffer = await request.arrayBuffer();
  if (buffer.byteLength > maxBytes) {
    throw new BodyTooLargeError();
  }
  return new TextDecoder('utf-8').decode(buffer);
}

function countUnicodeCodePoints(input: string): number {
  let count = 0;
  for (const _cp of input) {
    count += 1;
  }
  return count;
}

function validateAndScoreAssessOutput(
  raw: unknown,
  question: EssayQuestion,
  answer: string,
  blockId?: string,
): EssayGrade {
  if (!raw || typeof raw !== 'object' || !Array.isArray((raw as { criteria?: unknown }).criteria)) {
    throw new Error('Malformed provider assessment container.');
  }

  const targetCriteria = blockId ? getCriteriaForBlock(question, blockId) : question.criteria;
  const rawCriteria = (raw as { criteria: unknown[] }).criteria;
  if (rawCriteria.length !== targetCriteria.length) {
    throw new Error('Assessment criterion count mismatch.');
  }

  const expectedById = new Map(targetCriteria.map((c) => [c.id, c]));
  const normalizedAnswer = normalizeUnicodeText(answer);
  const seenIds = new Set<string>();
  const sanitized: CriterionAssessment[] = [];

  for (const item of rawCriteria) {
    if (!item || typeof item !== 'object') {
      throw new Error('Malformed criterion item.');
    }
    const rec = item as Record<string, unknown>;
    const criterionId = rec.criterionId;
    const level = rec.level;
    const feedback = rec.feedback;
    const evidence = rec.evidence;

    if (typeof criterionId !== 'string' || !expectedById.has(criterionId)) {
      throw new Error('Unknown criterionId in provider output.');
    }
    if (seenIds.has(criterionId)) {
      throw new Error('Duplicate criterionId in provider output.');
    }
    if (!isValidRubricLevel(level)) {
      throw new Error('Invalid level enum in provider output.');
    }
    if (typeof feedback !== 'string' || feedback.trim().length === 0) {
      throw new Error('Empty criterion feedback in provider output.');
    }

    let cleanEvidence: string | null = null;
    if (evidence !== null && evidence !== undefined) {
      if (typeof evidence !== 'string') {
        throw new Error('Invalid evidence type.');
      }
      const trimmedEvidence = evidence.trim();
      if (trimmedEvidence.length === 0) {
        throw new Error('Empty string evidence is invalid.');
      }
      const normalizedEvidence = normalizeUnicodeText(trimmedEvidence);
      if (!normalizedAnswer.includes(normalizedEvidence)) {
        throw new Error('Evidence quote does not match student answer.');
      }
      cleanEvidence = trimmedEvidence;
    }

    seenIds.add(criterionId);
    sanitized.push({
      criterionId,
      level,
      feedback: feedback.trim(),
      evidence: cleanEvidence,
    });
  }

  if (blockId) {
    const { totalUnits, maxUnits } = scoreBlockRubric(question.criteria, blockId, sanitized);
    return {
      questionId: question.id,
      blockId,
      rubricVersion: question.rubricVersion,
      source: 'groq',
      criteria: sanitized,
      totalUnits,
      maxUnits,
    };
  }

  const totalUnits = scoreRubric(question.criteria, sanitized);
  return {
    questionId: question.id,
    rubricVersion: question.rubricVersion,
    source: 'groq',
    criteria: sanitized,
    totalUnits,
    maxUnits: ESSAY_RUBRIC_TOTAL_UNITS,
  };
}

export function createGradeEssayHandler(deps: CreateGradeEssayHandlerDeps) {
  const timeoutMs = deps.timeoutMs ?? UPSTREAM_TIMEOUT_MS;

  return async function handleGradeEssay(request: Request): Promise<Response> {
    if (request.method !== 'POST') {
      return errorResponse(405, 'method_not_allowed', 'Chỉ hỗ trợ phương thức POST.');
    }

    let rawBody = '';
    try {
      rawBody = await readBoundedUtf8Body(request, MAX_REQUEST_BODY_BYTES);
    } catch (err) {
      if (err instanceof BodyTooLargeError) {
        return errorResponse(413, 'too_large', 'Dữ liệu gửi lên vượt quá 64 KiB.');
      }
      return errorResponse(400, 'invalid_request', 'Không đọc được nội dung yêu cầu.');
    }

    if (!deps.enabled) {
      return errorResponse(
        503,
        'unavailable',
        'Chức năng chấm Groq hiện đang tắt hoặc chưa cấu hình khóa máy chủ.',
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return errorResponse(400, 'invalid_request', 'Payload JSON không hợp lệ.');
    }

    if (!parsed || typeof parsed !== 'object') {
      return errorResponse(400, 'invalid_request', 'Payload phải là một JSON object.');
    }

    const { questionId, blockId, rubricVersion, answer } = parsed as Record<string, unknown>;
    if (
      typeof questionId !== 'string' ||
      typeof rubricVersion !== 'string' ||
      typeof answer !== 'string' ||
      (blockId !== undefined && typeof blockId !== 'string')
    ) {
      return errorResponse(
        400,
        'invalid_request',
        'Thiếu hoặc sai kiểu trường questionId, rubricVersion hoặc answer.',
      );
    }

    const question = deps.getQuestion(questionId);
    if (!question) {
      return errorResponse(400, 'invalid_request', 'Không tìm thấy câu hỏi tương ứng.');
    }

    const targetBlockId = typeof blockId === 'string' && blockId.length > 0 ? blockId : undefined;
    if (targetBlockId && getCriteriaForBlock(question, targetBlockId).length === 0) {
      return errorResponse(400, 'invalid_request', 'Không tìm thấy phần nhỏ tương ứng trong câu.');
    }

    if (rubricVersion !== question.rubricVersion) {
      return errorResponse(
        409,
        'stale_rubric',
        'Phiên bản barem của bài làm đã cũ, vui lòng tải lại câu hỏi.',
      );
    }

    if (answer.trim().length === 0) {
      return errorResponse(400, 'invalid_request', 'Bài viết không được để trống.');
    }

    if (countUnicodeCodePoints(answer) > MAX_ANSWER_CODE_POINTS) {
      return errorResponse(
        413,
        'too_large',
        'Bài viết vượt quá giới hạn 12.000 ký tự Unicode.',
      );
    }

    const controller = new AbortController();
    const timerId = setTimeout(() => controller.abort(), timeoutMs);

    let rawAssessment: unknown;
    try {
      rawAssessment = await deps.assess({
        question,
        blockId: targetBlockId,
        answer,
        signal: controller.signal,
      });
    } catch (err) {
      const code = (err as { code?: unknown })?.code;
      const status = (err as { status?: unknown })?.status;
      const isAbort =
        controller.signal.aborted ||
        (err instanceof Error && err.name === 'AbortError') ||
        code === 'timeout';

      if (isAbort) {
        return errorResponse(504, 'timeout', 'Quá thời gian phản hồi từ máy chủ chấm bài (20s).');
      }
      if (status === 429 || code === 'rate_limited') {
        return errorResponse(429, 'rate_limited', 'Hệ thống Groq đang chạm ngưỡng giới hạn lượt.');
      }
      if (code === 'unavailable') {
        return errorResponse(503, 'unavailable', 'Chức năng chấm Groq chưa sẵn sàng.');
      }
      return errorResponse(502, 'provider_error', 'Máy chủ chấm bài trả về lỗi.');
    } finally {
      clearTimeout(timerId);
    }

    try {
      const grade = validateAndScoreAssessOutput(rawAssessment, question, answer, targetBlockId);
      return jsonResponse(200, { ok: true, grade });
    } catch {
      return errorResponse(
        502,
        'provider_error',
        'Kết quả chấm từ AI không khớp hợp đồng barem của hệ thống.',
      );
    }
  };
}
