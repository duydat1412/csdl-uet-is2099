import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon, ResetIcon } from '@radix-ui/react-icons';
import { Surface } from '@/components/common/Surface';
import { Toolbar, ToolbarButton, ToolbarGroup } from '@/components/ui/liqui/toolbar';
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
    <Surface tone="subtle" className="rounded-xl p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className="font-mono text-xs font-bold tabular-nums"
          style={{ color: 'var(--accent-primary)' }}
        >
          Bước {safeIdx} / {maxIdx}
        </span>

        <Toolbar
          aria-label="Điều khiển từng bước thuật toán"
          glass={{ radius: 14, blur: 1, refraction: 40, bezel: 12 }}
        >
          <ToolbarGroup>
            <ToolbarButton
              type="button"
              focusableWhenDisabled={false}
              disabled={safeIdx <= 0}
              onClick={() => onIndexChange(Math.max(0, safeIdx - 1))}
              className="text-xs font-semibold cursor-pointer"
            >
              <ChevronLeftIcon className="w-3.5 h-3.5" aria-hidden />
              <span>Bước trước</span>
            </ToolbarButton>

            <ToolbarButton
              type="button"
              focusableWhenDisabled={false}
              disabled={safeIdx >= maxIdx}
              onClick={() => onIndexChange(Math.min(maxIdx, safeIdx + 1))}
              className="text-xs font-semibold cursor-pointer"
              style={
                safeIdx < maxIdx
                  ? { backgroundColor: 'var(--lq-accent)', color: 'var(--lq-accent-fg)' }
                  : undefined
              }
            >
              <span>Bước tiếp</span>
              <ChevronRightIcon className="w-3.5 h-3.5" aria-hidden />
            </ToolbarButton>

            <ToolbarButton
              type="button"
              focusableWhenDisabled={false}
              disabled={safeIdx === 0}
              onClick={() => onIndexChange(0)}
              aria-label="Về bước đầu"
              title="Về bước đầu"
              className="cursor-pointer"
            >
              <ResetIcon className="w-3.5 h-3.5" aria-hidden />
            </ToolbarButton>
          </ToolbarGroup>
        </Toolbar>
      </div>

      {current && (
        <div className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
          {current.label}
        </div>
      )}
    </Surface>
  );
};
