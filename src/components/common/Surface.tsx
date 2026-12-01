import React from 'react';
import { cn } from '@/lib/utils';

export type SurfaceTone = 'default' | 'subtle' | 'elevated' | 'coach' | 'error';

export interface SurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: SurfaceTone;
}

const TONE_STYLES: Record<SurfaceTone, React.CSSProperties> = {
  default: {
    backgroundColor: 'var(--bg-surface-solid)',
    borderColor: 'var(--border-subtle)',
    color: 'var(--text-primary)',
    boxShadow: 'var(--shadow-sm)',
  },
  subtle: {
    backgroundColor: 'var(--bg-subtle)',
    borderColor: 'var(--border-subtle)',
    color: 'var(--text-primary)',
  },
  elevated: {
    backgroundColor: 'var(--bg-surface-solid)',
    borderColor: 'var(--border-strong)',
    color: 'var(--text-primary)',
    boxShadow: 'var(--shadow-md)',
  },
  coach: {
    backgroundColor: 'var(--coach-bg)',
    borderColor: 'var(--coach-border)',
    color: 'var(--coach-text)',
  },
  error: {
    backgroundColor: 'var(--error-bg)',
    borderColor: 'var(--error-border)',
    color: 'var(--error-text)',
  },
};

/**
 * Flat high-contrast reading and study panel for prose, KaTeX, tables, and editors.
 */
export const Surface = React.forwardRef<HTMLDivElement, SurfaceProps>(
  ({ className, tone = 'default', style, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('rounded-2xl border transition-colors', className)}
      style={{ ...TONE_STYLES[tone], ...style }}
      {...props}
    >
      {children}
    </div>
  ),
);

Surface.displayName = 'Surface';
