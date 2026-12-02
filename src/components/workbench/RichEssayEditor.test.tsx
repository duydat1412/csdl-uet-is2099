import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { extractPlainTextFromHtml, RichEssayEditor } from './RichEssayEditor';

async function pickLiquiSelectOption(triggerLabel: RegExp, optionName: string | RegExp) {
  const trigger = screen.getByLabelText(triggerLabel);
  fireEvent.mouseDown(trigger);
  fireEvent.click(trigger);
  const option = await screen.findByRole('option', { name: optionName });
  fireEvent.pointerDown(option);
  fireEvent.pointerUp(option);
  fireEvent.click(option);
  await waitFor(() => {
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
}

describe('RichEssayEditor', () => {
  it('renders rich formatting toolbar (font, size, align, bullet list) and emits html + plain text', async () => {
    const onChange = vi.fn();
    render(
      <RichEssayEditor
        ariaLabel="Ô soạn thảo phần 1"
        valueHtml="<p>Ý chính thứ nhất</p>"
        onChange={onChange}
      />,
    );

    expect(screen.getByLabelText('Ô soạn thảo phần 1')).toBeInTheDocument();
    expect(screen.getByLabelText(/Phông chữ/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Cỡ chữ/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Căn giữa/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Danh sách chấm/i })).toBeInTheDocument();

    await pickLiquiSelectOption(/Cỡ chữ/i, '17px');
    fireEvent.click(screen.getByRole('button', { name: /Căn giữa/i }));
    fireEvent.click(screen.getByRole('button', { name: /Danh sách chấm/i }));

    await waitFor(() => {
      expect(onChange).toHaveBeenCalled();
      const lastCall = onChange.mock.calls[onChange.mock.calls.length - 1][0] as {
        html: string;
        text: string;
      };
      expect(lastCall.html).toContain('<ul>');
      expect(lastCall.text).toContain('Ý chính thứ nhất');
    });
  });

  it('extracts clean plain text from formatted HTML while preserving bullet structure', () => {
    const html =
      '<p><span style="font-size: 17px">Mở đầu</span></p><ul><li><p>Ý 1</p></li><li><p>Ý 2</p></li></ul>';
    const text = extractPlainTextFromHtml(html);
    expect(text).toContain('Mở đầu');
    expect(text).toContain('Ý 1');
    expect(text).toContain('Ý 2');
    expect(text).not.toContain('<p>');
    expect(extractPlainTextFromHtml('<p>   </p>')).toBe('');
  });

  it('preserves-tiptap-range-through-font-and-size-selects applies marks only to selected substring without jumping blocks', async () => {
    const onChange = vi.fn();
    render(
      <RichEssayEditor
        ariaLabel="Ô kiểm thử range"
        valueHtml="<p>Mở đầu Cụm từ cần tô đoạn cuối.</p><p>Khối hai giữ nguyên.</p>"
        onChange={onChange}
      />,
    );

    const textbox = screen.getByLabelText('Ô kiểm thử range');
    textbox.focus();
    const firstParagraph = textbox.querySelectorAll('p')[0];
    expect(firstParagraph?.textContent).toBe('Mở đầu Cụm từ cần tô đoạn cuối.');
    const textNode = firstParagraph.firstChild!;
    const startOffset = 'Mở đầu '.length;
    const endOffset = startOffset + 'Cụm từ cần tô'.length;

    const sel = window.getSelection();
    expect(sel).not.toBeNull();
    const domRange = document.createRange();
    domRange.setStart(textNode, startOffset);
    domRange.setEnd(textNode, endOffset);
    sel!.removeAllRanges();
    sel!.addRange(domRange);

    fireEvent(document, new Event('selectionchange'));
    fireEvent.mouseUp(textbox);

    await pickLiquiSelectOption(/Phông chữ/i, /Trang trọng \(Serif\)/i);
    await pickLiquiSelectOption(/Cỡ chữ/i, '19px');

    await waitFor(() => {
      expect(onChange).toHaveBeenCalled();
      const latest = onChange.mock.calls[onChange.mock.calls.length - 1][0] as {
        html: string;
        text: string;
      };
      expect(latest.html).toMatch(/font-family:\s*Georgia/i);
      expect(latest.html).toContain('font-size: 19px');
    });

    // Only selected substring inside paragraph 1 receives the spans; prefix, suffix, and block 2 remain unmarked
    const paragraphs = textbox.querySelectorAll('p');
    const styledSpans = Array.from(paragraphs[0].querySelectorAll('span[style]'));
    expect(styledSpans.some((el) => el.textContent?.includes('Cụm từ cần tô'))).toBe(true);
    expect(styledSpans.some((el) => el.textContent?.includes('Mở đầu'))).toBe(false);
    expect(styledSpans.some((el) => el.textContent?.includes('đoạn cuối'))).toBe(false);
    expect(paragraphs[1].querySelector('span[style]')).toBeNull();

    // Selection/caret remains within paragraph 1 and does not jump to paragraph 2
    await waitFor(() => {
      const activeSel = window.getSelection();
      expect(activeSel && activeSel.rangeCount > 0).toBe(true);
      if (!paragraphs[0].contains(activeSel!.anchorNode)) {
        throw new Error(
          `Selection mismatch: anchorNode=${activeSel?.anchorNode?.nodeName}:${activeSel?.anchorNode?.textContent}, activeEl=${document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName}, p0Html=${paragraphs[0].innerHTML}`,
        );
      }
    });
  });

  it('does-not-write-format-on-locked-editor ignores toolbar & select actions when disabled', () => {
    const onChange = vi.fn();
    render(
      <RichEssayEditor
        ariaLabel="Ô đã khóa"
        valueHtml="<p>Đã nộp bài</p>"
        disabled
        onChange={onChange}
      />,
    );

    const editable = screen.getByLabelText('Ô đã khóa');
    expect(editable).toHaveAttribute('contenteditable', 'false');

    const fontSelect = screen.getByLabelText(/Phông chữ/i);
    const sizeSelect = screen.getByLabelText(/Cỡ chữ/i);
    expect(fontSelect.getAttribute('aria-disabled') === 'true' || fontSelect.hasAttribute('disabled')).toBe(true);
    expect(sizeSelect.getAttribute('aria-disabled') === 'true' || sizeSelect.hasAttribute('disabled')).toBe(true);
    expect(screen.getByRole('button', { name: /Danh sách chấm/i })).toBeDisabled();

    fireEvent.click(fontSelect);
    fireEvent.click(sizeSelect);
    fireEvent.click(screen.getByRole('button', { name: /In đậm/i }));
    fireEvent.click(screen.getByRole('button', { name: /Căn giữa/i }));
    fireEvent.click(screen.getByRole('button', { name: /Danh sách chấm/i }));
    fireEvent.click(screen.getByRole('button', { name: /Xóa định dạng/i }));

    expect(onChange).not.toHaveBeenCalled();
    expect(editable.textContent).toBe('Đã nộp bài');
  });

  it('keeps storedMarks when picking font/size or toggling Bold+Italic at collapsed caret before typing', async () => {
    const onChange = vi.fn();
    render(
      <RichEssayEditor
        ariaLabel="Ô nhập caret"
        valueHtml="<p>Xin chao</p>"
        onChange={onChange}
      />,
    );

    const textbox = screen.getByLabelText('Ô nhập caret');
    textbox.focus();
    const p = textbox.querySelector('p')!;
    const textNode = p.firstChild!;
    const sel = window.getSelection()!;
    const caretRange = document.createRange();
    caretRange.setStart(textNode, textNode.textContent!.length);
    caretRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(caretRange);
    fireEvent(document, new Event('selectionchange'));
    fireEvent.mouseUp(textbox);

    await pickLiquiSelectOption(/Phông chữ/i, /Trang trọng \(Serif\)/i);
    await pickLiquiSelectOption(/Cỡ chữ/i, '19px');

    expect(screen.getByLabelText(/Phông chữ/i).textContent).toMatch(/Serif/i);
    expect(screen.getByLabelText(/Cỡ chữ/i).textContent).toContain('19px');

    fireEvent.click(screen.getByRole('button', { name: /In đậm/i }));
    fireEvent.click(screen.getByRole('button', { name: /In nghiêng/i }));

    expect(screen.getByLabelText(/Phông chữ/i).textContent).toMatch(/Serif/i);
    expect(screen.getByLabelText(/Cỡ chữ/i).textContent).toContain('19px');
    expect(screen.getByRole('button', { name: /In đậm/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /In nghiêng/i })).toHaveAttribute('aria-pressed', 'true');
  });

  it('supports roving ArrowRight/ArrowLeft keyboard navigation across all Toolbar toggles and actions', async () => {
    render(
      <RichEssayEditor
        ariaLabel="Ô roving toolbar"
        valueHtml="<p>Kiểm tra toolbar</p>"
        onChange={() => {}}
      />,
    );

    const toolbar = screen.getByRole('toolbar', { name: /Thanh định dạng văn bản/i });
    const boldBtn = screen.getByRole('button', { name: /In đậm/i });
    const italicBtn = screen.getByRole('button', { name: /In nghiêng/i });
    const underlineBtn = screen.getByRole('button', { name: /Gạch chân/i });
    const bulletBtn = screen.getByRole('button', { name: /Danh sách chấm/i });

    boldBtn.focus();
    expect(document.activeElement).toBe(boldBtn);
    expect(toolbar.contains(boldBtn)).toBe(true);

    fireEvent.keyDown(boldBtn, { key: 'ArrowRight' });
    await waitFor(() => expect(document.activeElement).toBe(italicBtn));

    fireEvent.keyDown(italicBtn, { key: 'ArrowRight' });
    await waitFor(() => expect(document.activeElement).toBe(underlineBtn));

    fireEvent.keyDown(underlineBtn, { key: 'ArrowRight' });
    await waitFor(() => expect(document.activeElement).toBe(bulletBtn));

    fireEvent.keyDown(bulletBtn, { key: 'ArrowLeft' });
    await waitFor(() => expect(document.activeElement).toBe(underlineBtn));
  });
});
