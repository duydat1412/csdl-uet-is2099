import React from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { DsaSnapshot } from '../../domain/dsa/types';

export interface DsaPlaybackProps {
  steps: readonly DsaSnapshot<unknown>[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
}

export const DsaPlayback: React.FC<DsaPlaybackProps> = ({
  steps,
  activeIndex,
  onIndexChange,
}) => {
  const maxIdx = Math.max(0, steps.length - 1);
  const safeIdx = Math.min(Math.max(0, activeIndex), maxIdx);
  const current = steps[safeIdx];

  return (
    <div
      className="rounded-xl p-3 border space-y-2"
      style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
          Bước {safeIdx} / {maxIdx}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safeIdx <= 0}
            onClick={() => onIndexChange(Math.max(0, safeIdx - 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Bước trước</span>
          </button>

          <button
            type="button"
            disabled={safeIdx >= maxIdx}
            onClick={() => onIndexChange(Math.min(maxIdx, safeIdx + 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
          >
            <span>Bước tiếp</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => onIndexChange(0)}
            aria-label="Về bước đầu"
            title="Về bước đầu"
            className="p-1.5 rounded-lg border cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {current && (
        <div className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
          {current.label}
        </div>
      )}
    </div>
  );
};
