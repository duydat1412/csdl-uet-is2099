import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import { FontFamily, FontSize, TextStyle } from '@tiptap/extension-text-style';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Eraser,
  Italic,
  List,
  ListOrdered,
  Redo2,
  Underline as UnderlineIcon,
  Undo2,
} from 'lucide-react';

export interface RichEssayEditorProps {
  ariaLabel: string;
  valueHtml: string;
  onChange: (payload: { html: string; text: string }) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
  minHeightClassName?: string;
}

const FONT_OPTIONS = [
  { label: 'Mặc định (Be Vietnam)', value: "'Be Vietnam Pro', system-ui, sans-serif" },
  { label: 'Trang trọng (Serif)', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Đơn cách (Mono)', value: "'JetBrains Mono', monospace" },
];

const SIZE_OPTIONS = ['13px', '15px', '17px', '19px'];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function normalizeToEditorHtml(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '<p></p>';
  if (/<[a-z][\s\S]*>/i.test(trimmed)) return raw;
  return trimmed
    .split(/\r?\n/)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join('');
}

export function extractPlainTextFromHtml(raw: string): string {
  if (!raw) return '';
  if (!/<[a-z][\s\S]*>/i.test(raw)) {
    return raw.replace(/\r\n/g, '\n').trim();
  }

  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(raw, 'text/html');
    const blocks: string[] = [];

    const walk = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const txt = node.textContent ?? '';
        if (txt) blocks.push(txt);
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      const el = node as HTMLElement;
      const tag = el.tagName.toLowerCase();
      if (tag === 'br') {
        blocks.push('\n');
        return;
      }
      if (tag === 'li') {
        const line = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
        if (line) blocks.push(`- ${line}\n`);
        return;
      }
      if (tag === 'p' || tag === 'div' || tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'blockquote') {
        const prevLen = blocks.length;
        el.childNodes.forEach(walk);
        if (blocks.length > prevLen) {
          blocks.push('\n');
        }
        return;
      }
      el.childNodes.forEach(walk);
    };

    doc.body.childNodes.forEach(walk);
    return blocks
      .join('')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  return raw
    .replace(/<\/(p|div|li|h[1-6]|blockquote)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export const RichEssayEditor: React.FC<RichEssayEditorProps> = ({
  ariaLabel,
  valueHtml,
  onChange,
  disabled = false,
  autoFocus = false,
  placeholder = 'Viết câu trả lời theo ý riêng của bạn...',
  minHeightClassName = 'min-h-[160px]',
}) => {
  const initialHtml = normalizeToEditorHtml(valueHtml);

  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      FontFamily,
      FontSize,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],
    content: initialHtml,
    editable: !disabled,
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-label': ariaLabel,
        'data-placeholder': placeholder,
        class: `studyhub-prose-editor ${minHeightClassName} outline-none px-3.5 py-3 text-sm leading-relaxed`,
      },
    },
    onUpdate: ({ editor: ed }) => {
      const html = ed.getHTML();
      const text = extractPlainTextFromHtml(html);
      onChange({ html, text });
    },
  });

  useEffect(() => {
    if (!editor) return;
    editor.setEditable(!disabled);
  }, [editor, disabled]);

  useEffect(() => {
    if (!editor) return;
    const normalized = normalizeToEditorHtml(valueHtml);
    if (editor.getHTML() !== normalized) {
      editor.commands.setContent(normalized, { emitUpdate: false });
    }
  }, [editor, valueHtml]);

  useEffect(() => {
    if (!editor || !autoFocus || disabled) return;
    editor.commands.focus('end');
  }, [editor, autoFocus, disabled]);

  const currentFontFamily =
    (editor?.getAttributes('textStyle').fontFamily as string | undefined) ?? FONT_OPTIONS[0].value;
  const currentFontSize =
    (editor?.getAttributes('textStyle').fontSize as string | undefined) ?? '15px';

  const toolbarBtnClass =
    'inline-flex items-center justify-center w-7 h-7 rounded-lg border text-xs transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed';

  const toolbarBtnStyle = (active: boolean): React.CSSProperties => ({
    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
    borderColor: active ? 'var(--accent-border)' : 'var(--border-subtle)',
    color: active ? 'var(--accent-primary)' : 'var(--text-primary)',
  });

  return (
    <div
      className="studyhub-rich-editor rounded-xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Rich-Text Formatting Toolbar */}
      <div
        role="toolbar"
        aria-label="Thanh định dạng văn bản"
        className="flex flex-wrap items-center gap-1.5 px-2.5 py-2 border-b"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <select
          aria-label="Phông chữ"
          disabled={disabled || !editor}
          value={currentFontFamily}
          onChange={(e) => editor?.chain().focus().setFontFamily(e.target.value).run()}
          className="h-7 rounded-lg border px-2 text-xs font-medium cursor-pointer disabled:opacity-50"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          {FONT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Cỡ chữ"
          disabled={disabled || !editor}
          value={currentFontSize}
          onChange={(e) => editor?.chain().focus().setFontSize(e.target.value).run()}
          className="h-7 rounded-lg border px-2 text-xs font-mono cursor-pointer disabled:opacity-50"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          {SIZE_OPTIONS.map((sz) => (
            <option key={sz} value={sz}>
              {sz}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="In đậm"
            aria-pressed={Boolean(editor?.isActive('bold'))}
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().toggleBold().run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(Boolean(editor?.isActive('bold')))}
          >
            <Bold className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label="In nghiêng"
            aria-pressed={Boolean(editor?.isActive('italic'))}
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().toggleItalic().run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(Boolean(editor?.isActive('italic')))}
          >
            <Italic className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label="Gạch chân"
            aria-pressed={Boolean(editor?.isActive('underline'))}
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().toggleUnderline().run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(Boolean(editor?.isActive('underline')))}
          >
            <UnderlineIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Căn trái"
            aria-pressed={Boolean(editor?.isActive({ textAlign: 'left' }))}
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().setTextAlign('left').run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(Boolean(editor?.isActive({ textAlign: 'left' })))}
          >
            <AlignLeft className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label="Căn giữa"
            aria-pressed={Boolean(editor?.isActive({ textAlign: 'center' }))}
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().setTextAlign('center').run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(Boolean(editor?.isActive({ textAlign: 'center' })))}
          >
            <AlignCenter className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label="Căn phải"
            aria-pressed={Boolean(editor?.isActive({ textAlign: 'right' }))}
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().setTextAlign('right').run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(Boolean(editor?.isActive({ textAlign: 'right' })))}
          >
            <AlignRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label="Căn đều"
            aria-pressed={Boolean(editor?.isActive({ textAlign: 'justify' }))}
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().setTextAlign('justify').run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(Boolean(editor?.isActive({ textAlign: 'justify' })))}
          >
            <AlignJustify className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Danh sách chấm"
            aria-pressed={Boolean(editor?.isActive('bulletList'))}
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(Boolean(editor?.isActive('bulletList')))}
          >
            <List className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label="Danh sách số"
            aria-pressed={Boolean(editor?.isActive('orderedList'))}
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(Boolean(editor?.isActive('orderedList')))}
          >
            <ListOrdered className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <button
            type="button"
            aria-label="Hoàn tác"
            disabled={disabled || !editor || !editor.can().undo()}
            onClick={() => editor?.chain().focus().undo().run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(false)}
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label="Làm lại"
            disabled={disabled || !editor || !editor.can().redo()}
            onClick={() => editor?.chain().focus().redo().run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(false)}
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label="Xóa định dạng"
            disabled={disabled || !editor}
            onClick={() => editor?.chain().focus().unsetAllMarks().clearNodes().run()}
            className={toolbarBtnClass}
            style={toolbarBtnStyle(false)}
            title="Xóa định dạng"
          >
            <Eraser className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
};
