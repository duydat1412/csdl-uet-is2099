import React, { useEffect, useRef, useState } from 'react';
import {
  EraserIcon,
  FontBoldIcon,
  FontItalicIcon,
  ListBulletIcon,
  ResetIcon,
  TextAlignCenterIcon,
  TextAlignJustifyIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  UnderlineIcon,
} from '@radix-ui/react-icons';
import { EditorContent, useEditor } from '@tiptap/react';
import TextAlign from '@tiptap/extension-text-align';
import { FontFamily, FontSize, TextStyle } from '@tiptap/extension-text-style';
import StarterKit from '@tiptap/starter-kit';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/liqui/select';
import { Toggle } from '@/components/ui/liqui/toggle';
import { ToggleGroup } from '@/components/ui/liqui/toggle-group';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
  ToolbarToggle,
} from '@/components/ui/liqui/toolbar';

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
  { label: 'Mặc định (Be Vietnam)', shortLabel: 'Be Vietnam', value: "'Be Vietnam Pro', system-ui, sans-serif" },
  { label: 'Trang trọng (Serif)', shortLabel: 'Serif', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Đơn cách (Mono)', shortLabel: 'Mono', value: "'JetBrains Mono', monospace" },
];

const SIZE_OPTIONS = ['13px', '15px', '17px', '19px'];

type AlignMode = 'left' | 'center' | 'right' | 'justify';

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
  const savedRangeRef = useRef<{ from: number; to: number } | null>(null);
  const restoreAfterSelectRef = useRef<boolean>(false);
  const restoreTimerRef = useRef<number | null>(null);
  const [, setToolbarTick] = useState(0);

  const editor = useEditor({
    // A suspended route may render before it commits. Create the editor after mount.
    immediatelyRender: false,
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
    onSelectionUpdate: ({ editor: ed }) => {
      savedRangeRef.current = {
        from: ed.state.selection.from,
        to: ed.state.selection.to,
      };
      setToolbarTick((t) => t + 1);
    },
    onTransaction: ({ editor: ed, transaction }) => {
      if (transaction.selectionSet) {
        savedRangeRef.current = {
          from: ed.state.selection.from,
          to: ed.state.selection.to,
        };
      }
      setToolbarTick((t) => t + 1);
    },
    onUpdate: ({ editor: ed }) => {
      const html = ed.getHTML();
      const text = extractPlainTextFromHtml(html);
      onChange({ html, text });
    },
  });

  useEffect(() => {
    if (!editor) return;
    editor.setEditable(!disabled, false);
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

  useEffect(() => {
    return () => {
      if (restoreTimerRef.current !== null) {
        window.clearTimeout(restoreTimerRef.current);
        restoreTimerRef.current = null;
      }
    };
  }, []);

  const captureEditorSelection = () => {
    if (!editor || disabled || editor.isDestroyed) return;
    const domSel = typeof document !== 'undefined' ? document.getSelection() : null;
    if (domSel && domSel.rangeCount > 0 && editor.view?.dom.contains(domSel.anchorNode)) {
      try {
        const range = domSel.getRangeAt(0);
        const from = editor.view.posAtDOM(range.startContainer, range.startOffset);
        const to = editor.view.posAtDOM(range.endContainer, range.endOffset);
        if (Number.isFinite(from) && Number.isFinite(to)) {
          const nextFrom = Math.min(from, to);
          const nextTo = Math.max(from, to);
          savedRangeRef.current = { from: nextFrom, to: nextTo };
          return;
        }
      } catch {
        // Fall through to ProseMirror state selection
      }
    }
    const pmSel = editor.state.selection;
    if (pmSel.to > pmSel.from || !savedRangeRef.current) {
      savedRangeRef.current = { from: pmSel.from, to: pmSel.to };
    }
  };

  const getSafeRange = () => {
    if (!editor) return null;
    const docMax = editor.state.doc.content.size;
    const raw = savedRangeRef.current ?? {
      from: editor.state.selection.from,
      to: editor.state.selection.to,
    };
    return {
      from: Math.max(0, Math.min(raw.from, docMax)),
      to: Math.max(0, Math.min(raw.to, docMax)),
    };
  };

  const applyWithSelection = (
    buildCommand: (chain: ReturnType<NonNullable<typeof editor>['chain']>) => ReturnType<NonNullable<typeof editor>['chain']>,
    preserveRange = true,
    focusEditor = true,
  ) => {
    if (disabled || !editor) return;
    const range = preserveRange ? getSafeRange() : null;
    const pendingStoredMarks = editor.state.selection.empty ? editor.state.storedMarks : null;
    const selectionDiffers = Boolean(
      range &&
        (editor.state.selection.from !== range.from || editor.state.selection.to !== range.to),
    );
    let chain = focusEditor ? editor.chain().focus() : editor.chain();
    if (range && selectionDiffers) {
      chain = chain.setTextSelection(range);
      if (range.from === range.to && pendingStoredMarks && pendingStoredMarks.length > 0) {
        chain = chain.command(({ tr }) => {
          tr.setStoredMarks(pendingStoredMarks);
          return true;
        });
      }
    }
    buildCommand(chain).run();
    savedRangeRef.current = {
      from: editor.state.selection.from,
      to: editor.state.selection.to,
    };
  };

  const restoreSelectionAfterPopupClose = () => {
    restoreTimerRef.current = null;
    if (!restoreAfterSelectRef.current || disabled || !editor || editor.isDestroyed) return;
    let editorDom: HTMLElement | null = null;
    try {
      editorDom = editor.view.dom;
    } catch {
      return;
    }
    if (editorDom.closest('[inert], [data-base-ui-inert]')) {
      restoreTimerRef.current = window.setTimeout(restoreSelectionAfterPopupClose, 60);
      return;
    }
    restoreAfterSelectRef.current = false;
    const range = getSafeRange();
    if (!range) return;
    const pendingStoredMarks = editor.state.selection.empty ? editor.state.storedMarks : null;
    const selectionDiffers =
      editor.state.selection.from !== range.from || editor.state.selection.to !== range.to;
    let chain = editor.chain().focus();
    if (selectionDiffers) {
      chain = chain.setTextSelection(range);
      if (range.from === range.to && pendingStoredMarks && pendingStoredMarks.length > 0) {
        chain = chain.command(({ tr }) => {
          tr.setStoredMarks(pendingStoredMarks);
          return true;
        });
      }
    }
    chain.run();
    savedRangeRef.current = {
      from: editor.state.selection.from,
      to: editor.state.selection.to,
    };
  };

  const currentFontFamily =
    (editor?.getAttributes('textStyle').fontFamily as string | undefined) ?? FONT_OPTIONS[0].value;
  const currentFontSize =
    (editor?.getAttributes('textStyle').fontSize as string | undefined) ?? '15px';
  const currentFontMeta =
    FONT_OPTIONS.find((opt) => opt.value === currentFontFamily) ?? FONT_OPTIONS[0];

  const activeAlign: AlignMode = editor?.isActive({ textAlign: 'center' })
    ? 'center'
    : editor?.isActive({ textAlign: 'right' })
      ? 'right'
      : editor?.isActive({ textAlign: 'justify' })
        ? 'justify'
        : 'left';

  const isDisabled = disabled || !editor;

  return (
    <div
      className="studyhub-rich-editor rounded-xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Liqui Rich-Text Formatting Bar: Selects + Toolbar + Alignment ToggleGroup */}
      <div
        className="flex flex-wrap items-center gap-1.5 px-2.5 py-2 border-b"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Font Family Select */}
        <Select
          modal={false}
          value={currentFontFamily}
          disabled={isDisabled}
          onOpenChange={(open) => {
            if (open) captureEditorSelection();
          }}
          onOpenChangeComplete={(open) => {
            if (!open) restoreSelectionAfterPopupClose();
          }}
          onValueChange={(nextFont) => {
            if (typeof nextFont === 'string' && nextFont) {
              restoreAfterSelectRef.current = true;
              applyWithSelection((c) => c.setFontFamily(nextFont), true, false);
            }
          }}
        >
          <SelectTrigger
            aria-label="Phông chữ"
            disabled={isDisabled}
            onPointerDownCapture={captureEditorSelection}
            onKeyDownCapture={captureEditorSelection}
            glass={{ radius: 14, blur: 1, refraction: 38, bezel: 10 }}
            className="!min-w-0 w-auto min-h-[30px] cursor-pointer"
          >
            <SelectValue className="text-xs font-medium">{currentFontMeta.shortLabel}</SelectValue>
          </SelectTrigger>
          <SelectContent className="min-w-[180px]">
            {FONT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Font Size Select */}
        <Select
          modal={false}
          value={currentFontSize}
          disabled={isDisabled}
          onOpenChange={(open) => {
            if (open) captureEditorSelection();
          }}
          onOpenChangeComplete={(open) => {
            if (!open) restoreSelectionAfterPopupClose();
          }}
          onValueChange={(nextSize) => {
            if (typeof nextSize === 'string' && nextSize) {
              restoreAfterSelectRef.current = true;
              applyWithSelection((c) => c.setFontSize(nextSize), true, false);
            }
          }}
        >
          <SelectTrigger
            aria-label="Cỡ chữ"
            disabled={isDisabled}
            onPointerDownCapture={captureEditorSelection}
            onKeyDownCapture={captureEditorSelection}
            glass={{ radius: 14, blur: 1, refraction: 38, bezel: 10 }}
            className="!min-w-0 w-auto min-h-[30px] cursor-pointer tabular-nums"
          >
            <SelectValue className="text-xs font-semibold tabular-nums">{currentFontSize}</SelectValue>
          </SelectTrigger>
          <SelectContent className="min-w-[96px]">
            {SIZE_OPTIONS.map((sz) => (
              <SelectItem key={sz} value={sz}>
                {sz}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Format Toggles + Undo/Redo/Clear Toolbar */}
        <Toolbar
          aria-label="Thanh định dạng văn bản"
          glass={{ radius: 16, blur: 1, refraction: 46, bezel: 11 }}
          className="max-w-full w-full sm:w-auto"
        >
          <ToolbarGroup className="flex-wrap">
            <ToolbarToggle
              aria-label="In đậm"
              pressed={Boolean(editor?.isActive('bold'))}
              disabled={isDisabled}
              focusableWhenDisabled={!isDisabled}
              onPressedChange={() => applyWithSelection((c) => c.toggleBold())}
              className="min-h-[28px] px-2 cursor-pointer"
            >
              <FontBoldIcon className="w-3.5 h-3.5" aria-hidden />
            </ToolbarToggle>

            <ToolbarToggle
              aria-label="In nghiêng"
              pressed={Boolean(editor?.isActive('italic'))}
              disabled={isDisabled}
              focusableWhenDisabled={!isDisabled}
              onPressedChange={() => applyWithSelection((c) => c.toggleItalic())}
              className="min-h-[28px] px-2 cursor-pointer"
            >
              <FontItalicIcon className="w-3.5 h-3.5" aria-hidden />
            </ToolbarToggle>

            <ToolbarToggle
              aria-label="Gạch chân"
              pressed={Boolean(editor?.isActive('underline'))}
              disabled={isDisabled}
              focusableWhenDisabled={!isDisabled}
              onPressedChange={() => applyWithSelection((c) => c.toggleUnderline())}
              className="min-h-[28px] px-2 cursor-pointer"
            >
              <UnderlineIcon className="w-3.5 h-3.5" aria-hidden />
            </ToolbarToggle>

            <ToolbarToggle
              aria-label="Danh sách chấm"
              pressed={Boolean(editor?.isActive('bulletList'))}
              disabled={isDisabled}
              focusableWhenDisabled={!isDisabled}
              onPressedChange={() => applyWithSelection((c) => c.toggleBulletList())}
              className="min-h-[28px] px-2 cursor-pointer"
            >
              <ListBulletIcon className="w-3.5 h-3.5" aria-hidden />
            </ToolbarToggle>

            <ToolbarToggle
              aria-label="Danh sách số"
              pressed={Boolean(editor?.isActive('orderedList'))}
              disabled={isDisabled}
              focusableWhenDisabled={!isDisabled}
              onPressedChange={() => applyWithSelection((c) => c.toggleOrderedList())}
              className="min-h-[28px] px-2 cursor-pointer"
            >
              <span className="text-[11px] font-bold leading-none tabular-nums" aria-hidden>
                1.
              </span>
            </ToolbarToggle>
          </ToolbarGroup>

          <ToolbarSeparator orientation="vertical" className="hidden sm:block" />

          <ToolbarGroup>
            <ToolbarButton
              type="button"
              aria-label="Hoàn tác"
              disabled={isDisabled || !editor?.can().undo()}
              focusableWhenDisabled={!isDisabled}
              onClick={() => {
                if (!isDisabled) editor.chain().focus().undo().run();
              }}
              className="min-h-[28px] px-2 cursor-pointer"
            >
              <ResetIcon className="w-3.5 h-3.5" aria-hidden />
            </ToolbarButton>

            <ToolbarButton
              type="button"
              aria-label="Làm lại"
              disabled={isDisabled || !editor?.can().redo()}
              focusableWhenDisabled={!isDisabled}
              onClick={() => {
                if (!isDisabled) editor.chain().focus().redo().run();
              }}
              className="min-h-[28px] px-2 cursor-pointer"
            >
              <ResetIcon className="w-3.5 h-3.5 -scale-x-100" aria-hidden />
            </ToolbarButton>

            <ToolbarButton
              type="button"
              aria-label="Xóa định dạng"
              title="Xóa định dạng"
              disabled={isDisabled}
              focusableWhenDisabled={!isDisabled}
              onClick={() => applyWithSelection((c) => c.unsetAllMarks().clearNodes())}
              className="min-h-[28px] px-2 cursor-pointer"
            >
              <EraserIcon className="w-3.5 h-3.5" aria-hidden />
            </ToolbarButton>
          </ToolbarGroup>
        </Toolbar>

        {/* Alignment ToggleGroup (sibling to avoid nested glass) */}
        <ToggleGroup
          aria-label="Căn lề đoạn văn"
          disabled={isDisabled}
          value={[activeAlign]}
          onValueChange={(values) => {
            if (isDisabled) return;
            const next = values[0] as AlignMode | undefined;
            if (next) {
              applyWithSelection((c) => c.setTextAlign(next));
            }
          }}
          glass={{ radius: 16, blur: 1, refraction: 44, bezel: 11 }}
        >
          <Toggle
            aria-label="Căn trái"
            value="left"
            disabled={isDisabled}
            className="min-h-[28px] px-2 cursor-pointer"
          >
            <TextAlignLeftIcon className="w-3.5 h-3.5" aria-hidden />
          </Toggle>
          <Toggle
            aria-label="Căn giữa"
            value="center"
            disabled={isDisabled}
            className="min-h-[28px] px-2 cursor-pointer"
          >
            <TextAlignCenterIcon className="w-3.5 h-3.5" aria-hidden />
          </Toggle>
          <Toggle
            aria-label="Căn phải"
            value="right"
            disabled={isDisabled}
            className="min-h-[28px] px-2 cursor-pointer"
          >
            <TextAlignRightIcon className="w-3.5 h-3.5" aria-hidden />
          </Toggle>
          <Toggle
            aria-label="Căn đều"
            value="justify"
            disabled={isDisabled}
            className="min-h-[28px] px-2 cursor-pointer"
          >
            <TextAlignJustifyIcon className="w-3.5 h-3.5" aria-hidden />
          </Toggle>
        </ToggleGroup>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
};
