import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CNXHKH_COURSE } from '../../courses/cnxhkh';
import { EXAM_DURATION_MS } from '../../domain/essay/examAttempt';
import type { EssayQuestion } from '../../domain/essay/types';
import { HUB_STORAGE_KEY, HubProvider } from '../store/hubStore';
import { EssayExamArena } from './EssayExamArena';

const STUDY = CNXHKH_COURSE.essayStudy!;

function renderArena() {
  return render(
    <HubProvider defaultCourseId={CNXHKH_COURSE.id}>
      <EssayExamArena courseId={CNXHKH_COURSE.id} study={STUDY} />
    </HubProvider>,
  );
}

async function typeIntoTipTap(textbox: HTMLElement, text: string) {
  await act(async () => {
    const p = textbox.querySelector('p') ?? textbox;
    p.textContent = text;
    fireEvent.input(textbox);
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 20));
  });
}

function makeGroqOk(question: EssayQuestion, unitsPerCriterion = true) {
  const totalUnits = unitsPerCriterion
    ? question.criteria.reduce((s, c) => s + c.metUnits, 0)
    : 0;
  return new Response(
    JSON.stringify({
      ok: true,
      grade: {
        questionId: question.id,
        rubricVersion: question.rubricVersion,
        source: 'groq',
        totalUnits,
        criteria: question.criteria.map((c) => ({
          criterionId: c.id,
          level: 'met',
          feedback: 'Đạt.',
          evidence: null,
        })),
      },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  );
}

describe('EssayExamArena', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('hides keywords and grading in Thi thử mode, persists drafts/pair on reload, and locks on timeout', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-30T10:00:00Z'));

    const { unmount } = renderArena();

    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu làm đề/i }));

    // In exam mode before submit: no keywords list, no rubric, no Chấm bằng Groq
    expect(screen.queryByRole('button', { name: /Chấm bằng Groq/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Barem luyện tập STUDYHUB/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Từ khóa gợi ý/i)).not.toBeInTheDocument();

    const textboxes = screen.getAllByRole('textbox');
    expect(textboxes).toHaveLength(2);
    const drawnHeadingsBefore = screen.getAllByTestId('exam-question-heading').map((h) => h.textContent);

    await act(async () => {
      const p = textboxes[0].querySelector('p') ?? textboxes[0];
      p.textContent = 'Nháp câu 1 được giữ qua reload.';
      fireEvent.input(textboxes[0]);
      await Promise.resolve();
      await vi.advanceTimersByTimeAsync(25);
    });

    // Reload -> same pair & draft preserved
    unmount();
    renderArena();
    const restoredHeadings = screen.getAllByTestId('exam-question-heading').map((h) => h.textContent);
    expect(restoredHeadings).toEqual(drawnHeadingsBefore);
    expect(screen.getAllByRole('textbox')[0].textContent).toBe(
      'Nháp câu 1 được giữ qua reload.',
    );

    // Advance past 60m deadline -> auto-closes and locks editor
    await act(async () => {
      await vi.advanceTimersByTimeAsync(EXAM_DURATION_MS + 1000);
    });

    const lockedTextboxes = screen.getAllByRole('textbox');
    expect(lockedTextboxes[0]).toHaveAttribute('contenteditable', 'false');
    expect(lockedTextboxes[1]).toHaveAttribute('contenteditable', 'false');
    expect(lockedTextboxes[0].textContent).toBe('Nháp câu 1 được giữ qua reload.');
  });

  it('requires confirmation before discarding an active writing attempt when redrawing or switching mode, and supports guided mode', async () => {
    renderArena();

    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu làm đề/i }));
    const textboxes = screen.getAllByRole('textbox');
    await typeIntoTipTap(textboxes[0], 'Bài đang làm dở');

    // Clicking Bốc đề mới asks for confirmation instead of immediately wiping
    fireEvent.click(screen.getByRole('button', { name: /Bốc đề mới/i }));
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    expect(screen.getByText(/Xác nhận bỏ lượt hiện tại/i)).toBeInTheDocument();

    // Cancel keeps active draft intact, then switch to guided mode after confirming discard
    fireEvent.click(screen.getByRole('button', { name: /Hủy/i }));
    expect(screen.getAllByRole('textbox')[0].textContent).toBe('Bài đang làm dở');
    fireEvent.click(screen.getByRole('button', { name: /Luyện đề có gợi ý/i }));
    expect(screen.getByText(/Xác nhận bỏ lượt hiện tại/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xác nhận/i }));

    expect(screen.getAllByText(/Từ khóa gợi ý/i)).toHaveLength(2);
  });

  it('supports combined Groq + self grading (800 + 600 => 7.00/10 Kết hợp), keeps Q1 on Q2 429, prevents duplicate save, and skips save when both blank', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const { unmount } = renderArena();
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu làm đề/i }));

    // Submit with both blank -> finished state, 0 API calls, NO save button
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài/i }));
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: /Lưu kết quả/i })).not.toBeInTheDocument();
    expect(screen.getByText(/cả hai bài trắng/i)).toBeInTheDocument();

    // Start fresh attempt with deterministic pair (cnxhkh-q01 & cnxhkh-q06)
    const rngSpy = vi.spyOn(Math, 'random');
    rngSpy.mockReturnValueOnce(0.01).mockReturnValueOnce(5 / 8 - 0.01);
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu lượt mới/i }));
    rngSpy.mockRestore();

    const textboxes = screen.getAllByRole('textbox');
    await typeIntoTipTap(textboxes[0], 'Trả lời câu A đủ ý cơ bản.');
    await typeIntoTipTap(textboxes[1], 'Trả lời câu B viết ngắn.');
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài/i }));

    const cards = screen.getAllByTestId('exam-question-card');
    const qIds = cards.map((c) => c.getAttribute('data-question-id')!);
    expect(qIds).toEqual(['cnxhkh-q01', 'cnxhkh-q06']);
    const q1 = STUDY.questions.find((q) => q.id === qIds[0])!;

    // Q1 graded by Groq (totalUnits 800), Q2 hits 429
    const q1Groq800 = new Response(
      JSON.stringify({
        ok: true,
        grade: {
          questionId: q1.id,
          rubricVersion: q1.rubricVersion,
          source: 'groq',
          totalUnits: 800,
          criteria: q1.criteria.map((c, idx) => ({
            criterionId: c.id,
            level: idx === 0 && c.metUnits >= 200 ? 'missing' : 'met',
            feedback: 'Nhận xét Q1.',
            evidence: null,
          })),
        },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );

    fetchSpy
      .mockResolvedValueOnce(q1Groq800)
      .mockResolvedValueOnce(new Response('Too many requests', { status: 429 }));

    fireEvent.click(screen.getByRole('button', { name: /Chấm toàn bài bằng Groq/i }));

    await waitFor(() => {
      expect(screen.getByText(/giới hạn lượt chấm \(429\)/i)).toBeInTheDocument();
      const q2CardReady = screen.getAllByTestId('exam-question-card')[1];
      const readyBtns = Array.from(q2CardReady.querySelectorAll('button')).filter((b) =>
        /^Đạt đủ/i.test(b.textContent ?? ''),
      );
      expect(readyBtns).toHaveLength(8);
    });

    // Draft of Q2 and Groq result of Q1 remain intact
    expect(screen.getAllByRole('textbox')[1].textContent).toBe(
      'Trả lời câu B viết ngắn.',
    );
    expect(cards[0].textContent).toContain('Nguồn: Groq');

    // On cnxhkh-q06, criteria indices 2 (250) + 3 (250) + 4..7 (4 * 25 = 100) sum to 600 units
    // Combined with Q1=800 -> 1400/200 = 7.00/10
    const q2Card = screen.getAllByTestId('exam-question-card')[1];
    const metChoiceButtons = Array.from(q2Card.querySelectorAll('button')).filter((b) =>
      /^Đạt đủ/i.test(b.textContent ?? ''),
    );
    expect(metChoiceButtons).toHaveLength(8);
    fireEvent.click(metChoiceButtons[2]);
    fireEvent.click(metChoiceButtons[3]);
    fireEvent.click(metChoiceButtons[4]);
    fireEvent.click(metChoiceButtons[5]);
    fireEvent.click(metChoiceButtons[6]);
    fireEvent.click(metChoiceButtons[7]);

    const confirmSelfBtn = Array.from(q2Card.querySelectorAll('button')).find((b) =>
      /Xác nhận điểm tự chấm/i.test(b.textContent ?? ''),
    )!;
    fireEvent.click(confirmSelfBtn);

    await waitFor(() => {
      expect(screen.getByText(/Tổng điểm luyện tập: 7\.00\/10/)).toBeInTheDocument();
      expect(screen.getByText(/Nguồn tổng hợp: Kết hợp/i)).toBeInTheDocument();
    });

    // Save twice + reload -> only 1 entry in localStorage
    const saveBtn = screen.getByRole('button', { name: /Lưu kết quả/i });
    fireEvent.click(saveBtn);
    fireEvent.click(saveBtn);

    unmount();
    renderArena();

    const storedHub = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as {
      examAttempts?: Array<{ mode: string; gradeSource: string; totalUnits: number }>;
    };
    expect(storedHub.examAttempts).toHaveLength(1);
    expect(storedHub.examAttempts?.[0].mode).toBe('exam');
    expect(storedHub.examAttempts?.[0].gradeSource).toBe('mixed');
    expect(storedHub.examAttempts?.[0].totalUnits).toBe(1400);
    expect(screen.getByText(/Tổng điểm luyện tập: 7\.00\/10/)).toBeInTheDocument();
    expect(screen.queryAllByRole('button', { name: /Chấm .*Groq|Tự chấm theo barem/i })).toHaveLength(0);
  });

  it('stops the old grading batch before sending another draft when a new attempt starts, and keeps old attempt if Hủy is chosen', async () => {
    let finishFirst!: (response: Response) => void;
    const firstResponse = new Promise<Response>((resolve) => {
      finishFirst = resolve;
    });
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
      .mockReturnValueOnce(firstResponse)
      .mockImplementation(async () => new Response('Unexpected second request', { status: 429 }));

    renderArena();
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu làm đề/i }));
    const oldAttemptId = screen.getByTestId('essay-exam-arena').getAttribute('data-attempt-id');
    const draftInputs = screen.getAllByRole('textbox');
    await typeIntoTipTap(draftInputs[0], 'Bản nháp câu đầu.');
    await typeIntoTipTap(draftInputs[1], 'Bản nháp câu sau chưa gửi.');
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài/i }));
    const firstId = screen.getAllByTestId('exam-question-card')[0].getAttribute('data-question-id');
    const firstQuestion = STUDY.questions.find((question) => question.id === firstId)!;
    fireEvent.click(screen.getByRole('button', { name: /Chấm toàn bài bằng Groq/i }));
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    // Clicking Bắt đầu lượt mới while grading is pending opens AlertDialog; Hủy keeps old attempt so it still receives result
    const newAttemptBtn = screen.getByRole('button', { name: /Bắt đầu lượt mới/i });
    newAttemptBtn.focus();
    fireEvent.click(newAttemptBtn);
    const dlg = await screen.findByRole('alertdialog');
    expect(within(dlg).getByText(/đang chờ chấm và chưa lưu/i)).toBeVisible();
    fireEvent.click(within(dlg).getByRole('button', { name: /^Hủy$/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    expect(screen.getByTestId('essay-exam-arena').getAttribute('data-attempt-id')).toBe(oldAttemptId);

    // Confirming Bắt đầu lượt mới aborts old request and ignores late response
    fireEvent.click(newAttemptBtn);
    const dlg2 = await screen.findByRole('alertdialog');
    fireEvent.click(within(dlg2).getByRole('button', { name: /^Xác nhận$/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    await act(async () => {
      finishFirst(makeGroqOk(firstQuestion));
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('essay-exam-arena').getAttribute('data-attempt-id')).not.toBe(oldAttemptId);
    expect(screen.getAllByRole('textbox')[0].textContent?.trim() ?? '').toBe('');
    expect(screen.getByText(/^(60:00|59:5[89])$/)).toBeVisible();
  });

  it('guards both Bốc đề mới and Bắt đầu lượt mới for submitted-ungraded and graded-unsaved attempts, but starts immediately after save', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
      const body = JSON.parse(String(init?.body ?? '{}')) as { questionId?: string };
      const q = STUDY.questions.find((item) => item.id === body.questionId) ?? STUDY.questions[0];
      return makeGroqOk(q);
    });

    const { unmount } = renderArena();
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu làm đề/i }));
    await typeIntoTipTap(screen.getAllByRole('textbox')[0], 'Bài viết câu 1 cần bảo vệ.');
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài/i }));

    const attemptId = screen.getByTestId('essay-exam-arena').getAttribute('data-attempt-id');
    const headingsBefore = screen.getAllByTestId('exam-question-heading').map((h) => h.textContent);

    // Submitted, ungraded: Bốc đề mới opens dialog -> Hủy keeps attempt & restores focus
    const redrawBtn = screen.getByRole('button', { name: /Bốc đề mới/i });
    redrawBtn.focus();
    fireEvent.click(redrawBtn);
    const dlgUnsubmitted = await screen.findByRole('alertdialog');
    expect(within(dlgUnsubmitted).getByText(/chưa được lưu vào Dashboard/i)).toBeVisible();
    fireEvent.click(within(dlgUnsubmitted).getByRole('button', { name: /^Hủy$/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    expect(screen.getByTestId('essay-exam-arena').getAttribute('data-attempt-id')).toBe(attemptId);
    expect(screen.getAllByTestId('exam-question-heading').map((h) => h.textContent)).toEqual(headingsBefore);
    expect(document.activeElement).toBe(redrawBtn);

    // Grade via Groq (graded, unsaved) -> Bắt đầu lượt mới opens dialog -> Escape cancels & preserves storage
    fireEvent.click(screen.getByRole('button', { name: /Chấm toàn bài bằng Groq/i }));
    await waitFor(() => {
      expect(screen.getByText(/Tổng điểm luyện tập: 5\.00\/10/i)).toBeVisible();
    });

    const newBtn = screen.getByRole('button', { name: /Bắt đầu lượt mới/i });
    newBtn.focus();
    fireEvent.click(newBtn);
    const dlgGraded = await screen.findByRole('alertdialog');
    fireEvent.keyDown(dlgGraded, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    expect(screen.getByTestId('essay-exam-arena').getAttribute('data-attempt-id')).toBe(attemptId);
    expect(screen.getByText(/Tổng điểm luyện tập: 5\.00\/10/i)).toBeVisible();
    expect(document.activeElement).toBe(newBtn);

    // Reload after cancel -> submitted/graded draft still in storage
    unmount();
    renderArena();
    expect(screen.getByTestId('essay-exam-arena').getAttribute('data-attempt-id')).toBe(attemptId);
    expect(screen.getAllByRole('textbox')[0].textContent).toBe('Bài viết câu 1 cần bảo vệ.');

    // Save to Dashboard -> now Bắt đầu lượt mới starts immediately without dialog & preserves saved record
    fireEvent.click(screen.getByRole('button', { name: /Lưu kết quả/i }));
    expect(screen.getByRole('button', { name: /Đã lưu kết quả vào Dashboard/i })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu lượt mới/i }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(screen.getByTestId('essay-exam-arena').getAttribute('data-attempt-id')).not.toBe(attemptId);
    const storedHub = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as {
      examAttempts?: Array<{ id: string }>;
    };
    expect(storedHub.examAttempts).toHaveLength(1);
    expect(storedHub.examAttempts?.[0].id).toBe(attemptId);
  });
});
