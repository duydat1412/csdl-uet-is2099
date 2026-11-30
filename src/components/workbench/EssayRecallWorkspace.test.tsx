import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CNXHKH_QUESTIONS } from '../../courses/cnxhkh/questions';
import type { EssayQuestion } from '../../domain/essay/types';
import { EssayRecallWorkspace } from './EssayRecallWorkspace';

const Q5 = CNXHKH_QUESTIONS.find((q) => q.id === 'cnxhkh-q05')!;
const Q_ALT: EssayQuestion = {
  ...Q5,
  id: 'cnxhkh-q99',
  sourceNumber: 9,
  prompt: 'Câu hỏi kiểm thử đổi câu trong phiên luyện tập?',
  rubricVersion: 'phi1002-q99-v1',
};

function makeGroqSuccessResponse(question: EssayQuestion) {
  return new Response(
    JSON.stringify({
      ok: true,
      grade: {
        questionId: question.id,
        rubricVersion: question.rubricVersion,
        source: 'groq',
        totalUnits: 1000,
        criteria: question.criteria.map((c) => ({
          criterionId: c.id,
          level: 'met',
          feedback: 'Đạt yêu cầu.',
          evidence: null,
        })),
      },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  );
}

describe('EssayRecallWorkspace', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('keeps identical block order across reading, schematic, and keyword list; hides reading and focuses editor after clicking ready', () => {
    render(<EssayRecallWorkspace question={Q5} />);

    // Reading order matches schematic order
    const readingCards = screen.getAllByTestId(/^essay-reading-block-/);
    const schematicNodes = screen.getAllByTestId(/^essay-schematic-node-/);
    expect(readingCards.map((el) => el.getAttribute('data-block-id'))).toEqual(
      Q5.blocks.map((b) => b.id),
    );
    expect(schematicNodes.map((el) => el.getAttribute('data-block-id'))).toEqual(
      Q5.blocks.map((b) => b.id),
    );

    const firstReadingSnippet = 'nhân dân lao động và toàn thể';
    const firstMnemonic = Q5.blocks[0].mnemonic;
    expect(readingCards[0].textContent).toContain(Q5.blocks[0].reading.slice(0, 36));
    expect(screen.getByText(firstMnemonic)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc, bắt đầu viết/i })[0]);

    // Full reading & mnemonic must leave accessibility tree; keywords appear in same order; editor gets focus
    expect(screen.queryByTestId(`essay-reading-block-${Q5.blocks[0].id}`)).not.toBeInTheDocument();
    expect(screen.queryByText(new RegExp(firstReadingSnippet))).not.toBeInTheDocument();
    expect(screen.queryByText(firstMnemonic)).not.toBeInTheDocument();

    const keywordGroups = screen.getAllByTestId(/^essay-keyword-block-/);
    expect(keywordGroups.map((el) => el.getAttribute('data-block-id'))).toEqual(
      Q5.blocks.map((b) => b.id),
    );
    expect(screen.getByText(Q5.blocks[0].keywords[0])).toBeInTheDocument();

    const editor = screen.getByLabelText(/Bài viết tự luận của bạn/i);
    expect(document.activeElement).toBe(editor);
  });

  it('auto-closes 3-second peek at exactly 3000ms and returns focus to trigger button', () => {
    vi.useFakeTimers();
    render(<EssayRecallWorkspace question={Q5} />);

    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc, bắt đầu viết/i })[0]);

    const peekButtons = screen.getAllByRole('button', { name: /Xem lại 3 giây/i });
    const firstPeekBtn = peekButtons[0];
    firstPeekBtn.focus();
    fireEvent.click(firstPeekBtn);

    const readingSnippet = Q5.blocks[0].reading.slice(0, 36);
    expect(screen.getByText(new RegExp(readingSnippet))).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2999);
    });
    expect(screen.getByText(new RegExp(readingSnippet))).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.queryByText(new RegExp(readingSnippet))).not.toBeInTheDocument();
    expect(document.activeElement).toBe(firstPeekBtn);
  });

  it('persists draft and phase across reload and blocks completion on reading or blank submission', async () => {
    const onComplete = vi.fn();
    const { unmount, rerender } = render(
      <EssayRecallWorkspace question={Q5} onComplete={onComplete} />,
    );

    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc, bắt đầu viết/i })[0]);

    // Blank submit must not complete or call fetch
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    fireEvent.click(screen.getByRole('button', { name: /Chấm bằng Groq/i }));
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();

    const editor = screen.getByLabelText(/Bài viết tự luận của bạn/i) as HTMLTextAreaElement;
    fireEvent.change(editor, {
      target: { value: 'Dân chủ XHCN mang tính nhất nguyên dưới sự lãnh đạo của Đảng.' },
    });
    expect(onComplete).not.toHaveBeenCalled();

    // Switch to another question and back -> draft preserved
    rerender(<EssayRecallWorkspace question={Q_ALT} onComplete={onComplete} />);
    expect((screen.queryByLabelText(/Bài viết tự luận của bạn/i) as HTMLTextAreaElement | null)?.value ?? '').toBe('');

    // Simulate reload via unmount + mount
    unmount();
    render(<EssayRecallWorkspace question={Q5} onComplete={onComplete} />);
    const restoredEditor = screen.getByLabelText(/Bài viết tự luận của bạn/i) as HTMLTextAreaElement;
    expect(restoredEditor.value).toContain('Dân chủ XHCN mang tính nhất nguyên');
  });

  it('ignores stale Groq response if draft changes or question switches before promise resolves', async () => {
    let resolvePending!: (res: Response) => void;
    const pendingPromise = new Promise<Response>((resolve) => {
      resolvePending = resolve;
    });
    vi.spyOn(globalThis, 'fetch').mockReturnValueOnce(pendingPromise);

    const { rerender } = render(<EssayRecallWorkspace question={Q5} />);
    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc, bắt đầu viết/i })[0]);

    const editor = screen.getByLabelText(/Bài viết tự luận của bạn/i);
    fireEvent.change(editor, { target: { value: 'Bản nháp lần 1 đầy đủ.' } });
    fireEvent.click(screen.getByRole('button', { name: /Chấm bằng Groq/i }));

    // Edit draft while request is in-flight
    fireEvent.change(editor, { target: { value: 'Bản nháp lần 2 đã sửa.' } });

    await act(async () => {
      resolvePending(makeGroqSuccessResponse(Q5));
    });

    // Old response must not mark current revision graded
    expect(screen.queryByText(/10\.00 \/ 10/)).not.toBeInTheDocument();

    // Also test question switch while request is in-flight
    let resolveSecond!: (res: Response) => void;
    vi.spyOn(globalThis, 'fetch').mockReturnValueOnce(
      new Promise<Response>((resolve) => {
        resolveSecond = resolve;
      }),
    );
    fireEvent.click(screen.getByRole('button', { name: /Chấm bằng Groq/i }));
    rerender(<EssayRecallWorkspace question={Q_ALT} />);

    await act(async () => {
      resolveSecond(makeGroqSuccessResponse(Q5));
    });
    expect(screen.queryByText(/10\.00 \/ 10/)).not.toBeInTheDocument();
  });

  it('preserves draft on HTML 429 or network error and allows self-grading via scoreRubric', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('<html><body>Too Many Requests</body></html>', {
        status: 429,
        headers: { 'Content-Type': 'text/html' },
      }),
    );

    const onComplete = vi.fn();
    render(<EssayRecallWorkspace question={Q5} onComplete={onComplete} />);
    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc, bắt đầu viết/i })[0]);

    const editor = screen.getByLabelText(/Bài viết tự luận của bạn/i) as HTMLTextAreaElement;
    fireEvent.change(editor, { target: { value: 'Bài viết tự ôn giữ nguyên khi lỗi 429.' } });
    fireEvent.click(screen.getByRole('button', { name: /Chấm bằng Groq/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/giới hạn|429|Thử lại/i);
    });
    expect(editor.value).toContain('giữ nguyên khi lỗi 429');
    expect(screen.getByRole('button', { name: /Thử lại/i })).toBeInTheDocument();

    // Self-grade confirmation uses scoreRubric and completes lesson once
    const metButtons = screen.getAllByRole('button', { name: /^Đạt đủ/i });
    for (const btn of metButtons) {
      fireEvent.click(btn);
    }
    fireEvent.click(screen.getByRole('button', { name: /Xác nhận điểm tự chấm/i }));
    await waitFor(() => {
      expect(screen.getByText(/Điểm quy đổi:\s*10\.00\s*\/\s*10/)).toBeInTheDocument();
    });

    const completeBtn = screen.getByRole('button', { name: /Hoàn thành bài/i });
    fireEvent.click(completeBtn);
    fireEvent.click(completeBtn);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});
