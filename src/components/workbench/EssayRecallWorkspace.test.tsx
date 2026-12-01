import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CNXHKH_QUESTIONS } from '../../courses/cnxhkh/questions';
import { getCriteriaForBlock } from '../../domain/essay/rubric';
import type { EssayQuestion } from '../../domain/essay/types';
import { EssayRecallWorkspace } from './EssayRecallWorkspace';

const Q1 = CNXHKH_QUESTIONS.find((q) => q.id === 'cnxhkh-q01')!;
const Q5 = CNXHKH_QUESTIONS.find((q) => q.id === 'cnxhkh-q05')!;
const Q7 = CNXHKH_QUESTIONS.find((q) => q.id === 'cnxhkh-q07')!; // Q7 has LaTeX $\frac{3}{4}$ in q7-b3
const Q_ALT: EssayQuestion = {
  ...Q5,
  id: 'cnxhkh-q99',
  sourceNumber: 9,
  prompt: 'Câu hỏi kiểm thử đổi câu trong phiên luyện tập?',
  rubricVersion: 'phi1002-q99-v2',
};

async function typeIntoTipTap(textbox: HTMLElement, text: string) {
  await act(async () => {
    const p = textbox.querySelector('p') ?? textbox;
    p.textContent = text;
    fireEvent.input(textbox);
    // Allow ProseMirror DOMObserver microtask + onUpdate to flush
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 20));
  });
}

function makeBlockGroqSuccessResponse(question: EssayQuestion, blockId: string) {
  const blockCriteria = getCriteriaForBlock(question, blockId);
  const maxUnits = blockCriteria.reduce((s, c) => s + c.metUnits, 0);
  return new Response(
    JSON.stringify({
      ok: true,
      grade: {
        questionId: question.id,
        blockId,
        rubricVersion: question.rubricVersion,
        source: 'groq',
        totalUnits: maxUnits,
        maxUnits,
        criteria: blockCriteria.map((c) => ({
          criterionId: c.id,
          level: 'met',
          feedback: 'Đạt yêu cầu phần này.',
          evidence: null,
        })),
      },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  );
}

describe('EssayRecallWorkspace v1.7 dual-view & per-block recall', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('toggles between Full LaTeX reading mode and Summary highlight mode while preserving block order', () => {
    render(<EssayRecallWorkspace question={Q7} />);

    // Order matches schematic nodes
    const readingCards = screen.getAllByTestId(/^essay-reading-block-/);
    const schematicNodes = screen.getAllByTestId(/^essay-schematic-node-/);
    expect(readingCards.map((el) => el.getAttribute('data-block-id'))).toEqual(
      Q7.blocks.map((b) => b.id),
    );
    expect(schematicNodes.map((el) => el.getAttribute('data-block-id'))).toEqual(
      Q7.blocks.map((b) => b.id),
    );

    // Default mode is Bản gốc đầy đủ (LaTeX)
    const fullBtn = screen.getByRole('button', { name: /Bản gốc đầy đủ \(LaTeX\)/i });
    const summaryBtn = screen.getByRole('button', { name: /Tóm tắt nhớ ảnh/i });
    expect(fullBtn).toHaveAttribute('aria-pressed', 'true');
    expect(summaryBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByTestId(`essay-full-reading-${Q7.blocks[2].id}`).querySelector('.katex')).not.toBeNull();
    expect(screen.queryByText(Q7.blocks[0].mnemonic)).not.toBeInTheDocument();

    // Switch to Tóm tắt nhớ ảnh
    fireEvent.click(summaryBtn);
    expect(summaryBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId(`essay-summary-reading-${Q7.blocks[0].id}`)).toBeInTheDocument();
    expect(screen.getByText(Q7.blocks[0].mnemonic)).toBeInTheDocument();
  });

  it('renders real Dual-Coding mnemonicImage inside Tóm tắt nhớ ảnh for blocks with artwork and hides it when writing opens', () => {
    render(<EssayRecallWorkspace question={Q1} />);

    fireEvent.click(screen.getByRole('button', { name: /Tóm tắt nhớ ảnh/i }));
    const img = screen.getByAltText(new RegExp(Q1.blocks[0].mnemonic.slice(0, 24)));
    expect(img).toHaveAttribute('src', Q1.blocks[0].mnemonicImage);

    // Clicking Đã đọc xong · Mở box viết hides the reading + illustration to prevent leakage
    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc xong · Mở box viết/i })[0]);
    expect(screen.queryByAltText(new RegExp(Q1.blocks[0].mnemonic.slice(0, 24)))).not.toBeInTheDocument();
  });

  it('collapses only the chosen block reading, opens TipTap editor beneath it, and keeps other blocks readable', async () => {
    render(<EssayRecallWorkspace question={Q5} />);

    const openButtons = screen.getAllByRole('button', { name: /Đã đọc xong · Mở box viết/i });
    expect(openButtons).toHaveLength(Q5.blocks.length);

    fireEvent.click(openButtons[0]);

    // Only block 0 collapses into keywords + editor; block 1 stays readable
    expect(screen.queryByTestId(`essay-reading-block-${Q5.blocks[0].id}`)).not.toBeInTheDocument();
    expect(screen.getByTestId(`essay-reading-block-${Q5.blocks[1].id}`)).toBeInTheDocument();
    expect(screen.getByTestId(`essay-keyword-block-${Q5.blocks[0].id}`)).toBeInTheDocument();
    expect(screen.getByTestId(`essay-editor-block-${Q5.blocks[0].id}`)).toBeInTheDocument();

    expect(screen.getByLabelText(/Phông chữ/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Cỡ chữ/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Danh sách chấm/i })).toBeInTheDocument();

    const textbox = screen.getByLabelText(`Bài viết phần ${Q5.blocks[0].label}`);
    await waitFor(() => {
      expect(document.activeElement).toBe(textbox);
    });
  });

  it('auto-closes 3-second peek on a block at 3000ms and returns focus to trigger button', () => {
    vi.useFakeTimers();
    render(<EssayRecallWorkspace question={Q5} />);

    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc xong · Mở box viết/i })[0]);

    const peekBtn = screen.getByRole('button', {
      name: `Xem lại 3 giây (${Q5.blocks[0].label})`,
    });
    peekBtn.focus();
    fireEvent.click(peekBtn);

    expect(screen.getByText(/Xem nhanh \(tự ẩn sau 3 giây\):/i)).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2999);
    });
    expect(screen.getByText(/Xem nhanh \(tự ẩn sau 3 giây\):/i)).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.queryByText(/Xem nhanh \(tự ẩn sau 3 giây\):/i)).not.toBeInTheDocument();
    expect(document.activeElement).toBe(peekBtn);
  });

  it('persists per-block rich text across reload and ignores stale Groq responses after edit or question switch', async () => {
    let resolvePending!: (res: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolvePending = resolve;
        }),
    );

    const { unmount, rerender } = render(<EssayRecallWorkspace question={Q5} />);
    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc xong · Mở box viết/i })[0]);

    // Blank submission must not call fetch
    fireEvent.click(screen.getByRole('button', { name: /Chấm phần này với Groq/i }));
    expect(fetchSpy).not.toHaveBeenCalled();

    const textbox = screen.getByLabelText(`Bài viết phần ${Q5.blocks[0].label}`);
    await typeIntoTipTap(textbox, 'Dân chủ XHCN mang bản chất chính trị nhất nguyên của Đảng.');

    // Send per-block grading request
    fireEvent.click(screen.getByRole('button', { name: /Chấm phần này với Groq/i }));
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const bodySent = JSON.parse(String(fetchSpy.mock.calls[0][1]?.body)) as {
      questionId: string;
      blockId: string;
      answer: string;
    };
    expect(bodySent.questionId).toBe(Q5.id);
    expect(bodySent.blockId).toBe(Q5.blocks[0].id);

    // Edit text while Groq request is still pending
    await typeIntoTipTap(textbox, 'Bản sửa mới hơn trong lúc chờ phản hồi.');

    await act(async () => {
      resolvePending(makeBlockGroqSuccessResponse(Q5, Q5.blocks[0].id));
    });

    // Stale grade must NOT be applied
    expect(screen.queryByText(/Điểm phần này:/i)).not.toBeInTheDocument();

    // Switch question and unmount/remount -> persisted per-block answer restores
    rerender(<EssayRecallWorkspace question={Q_ALT} />);
    expect(screen.queryByTestId(`essay-editor-block-${Q5.blocks[0].id}`)).not.toBeInTheDocument();

    unmount();
    render(<EssayRecallWorkspace question={Q5} />);
    const restoredBox = screen.getByLabelText(`Bài viết phần ${Q5.blocks[0].label}`);
    expect(restoredBox.textContent).toContain('Bản sửa mới hơn trong lúc chờ phản hồi');
  });

  it('recovers cleanly from HTML 429 and requires every block graded before enabling lesson completion', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('<html><body>Too Many Requests</body></html>', {
        status: 429,
        headers: { 'Content-Type': 'text/html' },
      }),
    );

    const onComplete = vi.fn();
    render(<EssayRecallWorkspace question={Q5} onComplete={onComplete} />);

    // Open and write on Block 0, trigger 429 error
    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc xong · Mở box viết/i })[0]);
    const box0 = screen.getByLabelText(`Bài viết phần ${Q5.blocks[0].label}`);
    await typeIntoTipTap(box0, 'Nội dung khối 1 giữ nguyên khi gặp lỗi 429.');

    fireEvent.click(screen.getByRole('button', { name: /Chấm phần này với Groq/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Thử lại/i })).toBeInTheDocument();
    });
    expect(box0.textContent).toContain('giữ nguyên khi gặp lỗi 429');

    // Complete remaining blocks via self-grading -> complete button unlocks only after ALL 5 blocks are graded
    const completeBtn = screen.getByRole('button', { name: /Hoàn thành bài/i });
    expect(completeBtn).toBeDisabled();

    for (let i = 0; i < Q5.blocks.length; i += 1) {
      const block = Q5.blocks[i];
      if (i > 0) {
        const nextOpenBtns = screen.getAllByRole('button', { name: /Đã đọc xong · Mở box viết/i });
        fireEvent.click(nextOpenBtns[0]);
        const box = screen.getByLabelText(`Bài viết phần ${block.label}`);
        await typeIntoTipTap(box, `Bài viết đầy đủ cho khối ${block.label}.`);
      }

      const selfBtns = screen.getAllByRole('button', { name: /^Tự chấm phần này$/i });
      fireEvent.click(selfBtns[selfBtns.length - 1]);

      const metButtons = screen.getAllByRole('button', { name: /^Đạt đủ/i });
      for (const btn of metButtons) {
        fireEvent.click(btn);
      }
      fireEvent.click(screen.getByRole('button', { name: /Xác nhận điểm tự chấm/i }));
    }

    await waitFor(() => {
      expect(screen.getByText(/Tổng điểm tích lũy:\s*10\.00\s*\/\s*10\.00/)).toBeInTheDocument();
      expect(completeBtn).not.toBeDisabled();
    });

    fireEvent.click(completeBtn);
    fireEvent.click(completeBtn);
    expect(onComplete).toHaveBeenCalledTimes(1);
  }, 15_000);
});
