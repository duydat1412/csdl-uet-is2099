import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/liqui/dialog';
import { Input } from '@/components/ui/liqui/input';
import { Surface } from '@/components/common/Surface';

export interface CommandPaletteAction {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  actions: CommandPaletteAction[];
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, actions }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const executedRef = useRef(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? actions.filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q) ||
            (a.subtitle && a.subtitle.toLowerCase().includes(q)),
        )
      : actions.slice(0, 14);
  }, [actions, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      executedRef.current = false;
      return;
    }
    executedRef.current = false;
    setActiveIndex(0);
    const id = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    setActiveIndex((prev) => {
      if (filtered.length === 0) return 0;
      return Math.min(prev, filtered.length - 1);
    });
  }, [filtered.length]);

  const runAction = (action: CommandPaletteAction | undefined) => {
    if (!action || executedRef.current) return;
    executedRef.current = true;
    action.onSelect();
    onClose();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogContent
        aria-label="Tìm kiếm nhanh STUDYHUB"
        initialFocus={inputRef}
        className="lq-shell-dialog !top-[12vh] !translate-y-0 w-[min(38rem,calc(100vw-2rem))]"
        glass={{ elevated: true, radius: 24, blur: 1, refraction: 90, bezel: 22 }}
      >
        <DialogTitle className="sr-only">Tìm kiếm nhanh STUDYHUB</DialogTitle>
        <div className="-mx-2 -my-1 space-y-3">
          <Input
            ref={inputRef}
            aria-label="Tìm nhanh bài học, công thức, phòng Lab, đề thi"
            placeholder="Tìm nhanh bài học, công thức, phòng Lab, đề thi cuối kỳ, Change Logs..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (filtered.length > 0) {
                  setActiveIndex((i) => (i + 1) % filtered.length);
                }
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (filtered.length > 0) {
                  setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
                }
              } else if (e.key === 'Enter') {
                e.preventDefault();
                runAction(filtered[activeIndex]);
              }
            }}
            start={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--lq-accent)]" aria-hidden />}
            end={
              <kbd
                className="text-[11px] font-sans px-1.5 py-0.5 rounded border"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
              >
                ESC
              </kbd>
            }
          />

          <Surface className="max-h-[54vh] overflow-y-auto p-1.5 space-y-1">
            {filtered.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                Không tìm thấy mục phù hợp với &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <div
                role="listbox"
                aria-label="Kết quả tìm kiếm nhanh"
                className="space-y-1"
              >
                {filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => runAction(item)}
                      className="w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--lq-accent)' : 'transparent',
                        color: isActive ? 'var(--lq-accent-fg)' : 'var(--text-primary)',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{item.title}</div>
                        {item.subtitle && (
                          <div
                            className="text-xs truncate"
                            style={{
                              color: isActive ? 'var(--lq-accent-fg)' : 'var(--text-muted)',
                              opacity: isActive ? 0.88 : 1,
                            }}
                          >
                            {item.subtitle}
                          </div>
                        )}
                      </div>
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 border"
                        style={{
                          backgroundColor: isActive ? 'transparent' : 'var(--bg-subtle)',
                          color: isActive ? 'var(--lq-accent-fg)' : 'var(--accent-primary)',
                          borderColor: isActive ? 'currentColor' : 'var(--border-subtle)',
                        }}
                      >
                        {item.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </Surface>
        </div>
      </DialogContent>
    </Dialog>
  );
};
