import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { extractPlainTextFromHtml, RichEssayEditor } from './RichEssayEditor';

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

    fireEvent.change(screen.getByLabelText(/Cỡ chữ/i), { target: { value: '17px' } });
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

  it('respects disabled state and disables toolbar buttons', () => {
    render(
      <RichEssayEditor
        ariaLabel="Ô đã khóa"
        valueHtml="<p>Đã nộp bài</p>"
        disabled
        onChange={vi.fn()}
      />,
    );

    const editable = screen.getByLabelText('Ô đã khóa');
    expect(editable).toHaveAttribute('contenteditable', 'false');
    expect(screen.getByRole('button', { name: /Danh sách chấm/i })).toBeDisabled();
  });
});
