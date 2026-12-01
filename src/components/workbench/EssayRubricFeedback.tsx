import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, CheckCircle2, ClipboardCheck, Quote, Sparkles } from 'lucide-react';
import {
  getCriteriaForBlock,
  scoreBlockRubric,
  scoreRubric,
} from '../../domain/essay/rubric';
import type {
  CriterionAssessment,
  EssayGrade,
  EssayQuestion,
  RubricCriterion,
  RubricLevel,
} from '../../domain/essay/types';

export interface EssayRubricFeedbackProps {
  question: EssayQuestion;
  blockId?: string;
  grade?: EssayGrade;
  isStale?: boolean;
  displayMaxPoints?: number;
  forceSelfMode?: boolean;
  onConfirmSelfGrade?: (grade: EssayGrade) => void;
  onReviewBlock?: (blockId: string) => void;
}

function formatUnits(units: number, displayMaxPoints: number): string {
  const scaled = (units / 1000) * displayMaxPoints;
  return scaled.toFixed(2);
}

const LEVEL_META: Record<
  RubricLevel,
  { label: string; bg: string; border: string; text: string }
> = {
  met: {
    label: 'Đạt đủ',
    bg: 'var(--success-bg)',
    border: 'var(--success-border)',
    text: 'var(--success-text)',
  },
  partial: {
    label: 'Đạt một phần',
    bg: 'var(--coach-bg)',
    border: 'var(--coach-border)',
    text: 'var(--coach-text)',
  },
  missing: {
    label: 'Chưa đạt',
    bg: 'var(--bg-subtle)',
    border: 'var(--border-subtle)',
    text: 'var(--text-secondary)',
  },
};

function buildInitialLevels(
  criteria: readonly RubricCriterion[],
  grade?: EssayGrade,
): Record<string, RubricLevel> {
  const levels: Record<string, RubricLevel> = {};
  for (const c of criteria) {
    const existing = grade?.criteria.find((a) => a.criterionId === c.id);
    levels[c.id] = existing?.level ?? 'missing';
  }
  return levels;
}

export const EssayRubricFeedback: React.FC<EssayRubricFeedbackProps> = ({
  question,
  blockId,
  grade,
  isStale = false,
  displayMaxPoints = 10,
  forceSelfMode = false,
  onConfirmSelfGrade,
  onReviewBlock,
}) => {
  const targetCriteria = useMemo(
    () => (blockId ? getCriteriaForBlock(question, blockId) : question.criteria),
    [question, blockId],
  );
  const maxRubricUnits = useMemo(
    () => (blockId ? targetCriteria.reduce((sum, c) => sum + c.metUnits, 0) : 1000),
    [blockId, targetCriteria],
  );
  const effectiveDisplayMaxLabel = blockId
    ? ((maxRubricUnits / 1000) * displayMaxPoints).toFixed(2)
    : String(displayMaxPoints);

  const [selfMode, setSelfMode] = useState<boolean>(forceSelfMode);
  const prevForceSelfRef = useRef<boolean>(forceSelfMode);
  if (forceSelfMode && !prevForceSelfRef.current) {
    prevForceSelfRef.current = true;
    if (!selfMode) {
      setSelfMode(true);
    }
  } else if (!forceSelfMode && prevForceSelfRef.current) {
    prevForceSelfRef.current = false;
  }

  const [selfLevels, setSelfLevels] = useState<Record<string, RubricLevel>>(() =>
    buildInitialLevels(targetCriteria, grade),
  );

  useEffect(() => {
    setSelfLevels(buildInitialLevels(targetCriteria, grade));
  }, [targetCriteria, grade]);

  const selfAssessments: CriterionAssessment[] = targetCriteria.map((c) => {
    const level = selfLevels[c.id] ?? 'missing';
    return {
      criterionId: c.id,
      level,
      feedback:
        level === 'met'
          ? 'Tự đối chiếu: đã trình bày đủ luận điểm cốt lõi của tiêu chí này.'
          : level === 'partial'
            ? 'Tự đối chiếu: đã chạm ý chính nhưng còn thiếu vế phụ hoặc diễn giải chưa trọn.'
            : 'Tự đối chiếu: còn thiếu ý này trong bài viết.',
      evidence: null,
    };
  });

  const selfTotalUnits = blockId
    ? scoreBlockRubric(question.criteria, blockId, selfAssessments).totalUnits
    : scoreRubric(question.criteria, selfAssessments);
  const isEditingSelfGrade = Boolean(onConfirmSelfGrade && selfMode);

  const handleConfirmSelf = () => {
    if (!onConfirmSelfGrade) return;
    const confirmed: EssayGrade = {
      questionId: question.id,
      ...(blockId ? { blockId } : {}),
      rubricVersion: question.rubricVersion,
      source: 'self',
      criteria: selfAssessments,
      totalUnits: selfTotalUnits,
      ...(blockId ? { maxUnits: maxRubricUnits } : {}),
    };
    onConfirmSelfGrade(confirmed);
    setSelfMode(false);
  };

  const sourceLabel =
    grade?.source === 'groq'
      ? 'Groq'
      : grade?.source === 'self'
        ? 'Tự chấm'
        : grade?.source === 'blank'
          ? 'Bài trống'
          : 'Chưa chấm';

  return (
    <div
      className="rounded-2xl border p-4 space-y-4"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              {question.rubricLabel}
            </span>
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              Nguồn: {sourceLabel}
            </span>
          </div>
          {grade && (
            <div className="text-base font-bold tabular-nums">
              {blockId ? 'Điểm phần này' : 'Điểm quy đổi'}:{' '}
              {formatUnits(grade.totalUnits, displayMaxPoints)} / {effectiveDisplayMaxLabel}
              <span
                className="ml-2 text-xs font-normal"
                style={{ color: 'var(--text-muted)' }}
              >
                ({grade.totalUnits}/{maxRubricUnits} đơn vị barem)
              </span>
            </div>
          )}
        </div>

        {onConfirmSelfGrade && (
          <button
            type="button"
            onClick={() => setSelfMode((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer"
            style={{
              backgroundColor: selfMode ? 'var(--accent-soft)' : 'var(--bg-subtle)',
              borderColor: selfMode ? 'var(--accent-border)' : 'var(--border-subtle)',
              color: selfMode ? 'var(--accent-primary)' : 'var(--text-primary)',
            }}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>{selfMode ? 'Đóng bảng tự chấm' : 'Tự chấm theo barem'}</span>
          </button>
        )}
      </div>

      {isStale && grade && (
        <div
          className="rounded-xl p-3 border text-xs font-medium"
          style={{
            backgroundColor: 'var(--coach-bg)',
            borderColor: 'var(--coach-border)',
            color: 'var(--coach-text)',
          }}
        >
          Kết quả này thuộc bản nháp trước hoặc phiên bản barem cũ. Hãy chấm lại hoặc xác nhận lại điểm tự chấm cho bản viết hiện tại.
        </div>
      )}

      {grade && !isEditingSelfGrade && (
        <div className="space-y-2.5">
          {targetCriteria.map((c, idx) => {
            const assessment = grade.criteria.find((a) => a.criterionId === c.id);
            const level: RubricLevel = assessment?.level ?? 'missing';
            const meta = LEVEL_META[level];
            const earnedUnits =
              level === 'met' ? c.metUnits : level === 'partial' ? c.partialUnits : 0;

            return (
              <div
                key={c.id}
                className="rounded-xl border p-3 space-y-2"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="text-xs sm:text-sm font-semibold flex-1 min-w-0">
                    <span
                      className="font-mono mr-1.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      [{c.kind === 'expression' ? 'Diễn đạt' : `Ý ${idx + 1}`}]
                    </span>
                    {c.description}
                  </div>
                  <span
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border shrink-0"
                    style={{
                      backgroundColor: meta.bg,
                      borderColor: meta.border,
                      color: meta.text,
                    }}
                  >
                    {meta.label} · {formatUnits(earnedUnits, displayMaxPoints)}/
                    {formatUnits(c.metUnits, displayMaxPoints)}
                  </span>
                </div>

                {assessment?.feedback && (
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {assessment.feedback}
                  </p>
                )}

                {assessment?.evidence && (
                  <blockquote
                    className="flex items-start gap-1.5 rounded-lg p-2 text-xs italic border"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Quote className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>“{assessment.evidence}”</span>
                  </blockquote>
                )}

                {onReviewBlock && c.blockIds.length > 0 && level !== 'met' && (
                  <div>
                    <button
                      type="button"
                      onClick={() => onReviewBlock(c.blockIds[0])}
                      className="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer underline-offset-2 hover:underline"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Đọc lại khối liên quan</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {isEditingSelfGrade && (
        <div
          className="rounded-xl border p-3.5 space-y-3"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold flex items-center gap-1.5" style={{ color: 'var(--accent-primary)' }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Đối chiếu từng tiêu chí barem (tự chấm)</span>
            </div>
            <div className="text-xs font-bold tabular-nums">
              Tạm tính: {formatUnits(selfTotalUnits, displayMaxPoints)} / {effectiveDisplayMaxLabel}
            </div>
          </div>

          <div className="space-y-3">
            {targetCriteria.map((c, idx) => {
              const current = selfLevels[c.id] ?? 'missing';
              const choices: Array<{ level: RubricLevel; label: string }> = [
                { level: 'missing', label: 'Chưa đạt (0)' },
                {
                  level: 'partial',
                  label: `Một phần (+${formatUnits(c.partialUnits, displayMaxPoints)})`,
                },
                {
                  level: 'met',
                  label: `Đạt đủ (+${formatUnits(c.metUnits, displayMaxPoints)})`,
                },
              ];

              return (
                <div
                  key={c.id}
                  className="rounded-xl border p-3 space-y-2"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="text-xs font-semibold">
                    {idx + 1}. {c.description}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {choices.map((ch) => {
                      const active = current === ch.level;
                      return (
                        <button
                          key={ch.level}
                          type="button"
                          onClick={() =>
                            setSelfLevels((prev) => ({
                              ...prev,
                              [c.id]: ch.level,
                            }))
                          }
                          aria-pressed={active}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-subtle)',
                            borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                            color: active ? '#FFFFFF' : 'var(--text-primary)',
                          }}
                        >
                          {ch.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleConfirmSelf}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Xác nhận điểm tự chấm</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
