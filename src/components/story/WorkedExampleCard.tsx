import React from 'react';
import { CheckCircledIcon, FileTextIcon, StarIcon } from '@radix-ui/react-icons';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/ui/liqui/collapsible';
import { WorkedExampleSpec } from '../../domain/types';
import { RichText } from '../common/RichText';
import { Surface } from '../common/Surface';

export interface WorkedExampleCardProps {
  example: WorkedExampleSpec;
  defaultOpen?: boolean;
}

export const WorkedExampleCard: React.FC<WorkedExampleCardProps> = ({
  example,
  defaultOpen = true,
}) => {
  return (
    <section
      className="my-4 rounded-2xl border overflow-hidden transition-colors"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        borderColor: 'var(--border-strong)',
      }}
    >
      <Collapsible defaultOpen={defaultOpen} className="w-full">
        <CollapsibleTrigger className="cursor-pointer rounded-none">
          <div className="flex items-center gap-2 min-w-0">
            <FileTextIcon className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden />
            <div className="min-w-0">
              <div
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent-primary)' }}
              >
                Bài giải mẫu chuẩn Tự luận
              </div>
              <div className="text-sm font-bold truncate">{example.title}</div>
            </div>
          </div>
        </CollapsibleTrigger>

        <CollapsiblePanel className="mt-0 rounded-none border-t border-[var(--border-subtle)] p-0">
          <Surface
            className="p-4 space-y-3 text-sm leading-relaxed"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          >
            <div
              className="p-3 rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-muted)' }}>
                Đề bài:
              </div>
              <RichText content={example.problemStatement} />
            </div>

            <div className="space-y-2">
              {example.steps.map((s, idx) => (
                <div
                  key={`${example.id}-step-${idx}`}
                  className="p-3 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="text-xs font-bold mb-1 tabular-nums"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    Bước {idx + 1}: {s.label}
                  </div>
                  <RichText content={s.markdownLatex} />
                </div>
              ))}
            </div>

            <div
              className="p-3 rounded-xl border"
              style={{
                backgroundColor: 'var(--success-bg)',
                borderColor: 'var(--success-border)',
                color: 'var(--success-text)',
              }}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide mb-1">
                <CheckCircledIcon className="w-3.5 h-3.5 shrink-0" aria-hidden />
                <span>Kết luận trình bày bài thi:</span>
              </div>
              <RichText content={example.conclusion} />
            </div>

            {example.examTip && (
              <div
                className="p-3 rounded-xl border flex items-start gap-2 text-xs sm:text-sm"
                style={{
                  backgroundColor: 'var(--info-bg)',
                  borderColor: 'var(--info-border)',
                  color: 'var(--info-text)',
                }}
              >
                <StarIcon className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
                <div className="flex-1 min-w-0">
                  <span className="font-bold mr-1">Mẹo chấm điểm:</span>
                  <RichText content={example.examTip} />
                </div>
              </div>
            )}
          </Surface>
        </CollapsiblePanel>
      </Collapsible>
    </section>
  );
};
