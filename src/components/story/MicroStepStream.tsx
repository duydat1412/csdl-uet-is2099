import React, { useState } from 'react';
import {
  ArrowRightIcon,
  CheckCircledIcon,
  ClockIcon,
  Component1Icon,
  Crosshair1Icon,
  EyeOpenIcon,
  LightningBoltIcon,
  QuestionMarkCircledIcon,
  StarIcon,
} from '@radix-ui/react-icons';
import { Button } from '@/components/ui/liqui/button';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/ui/liqui/collapsible';
import { LessonSpec, MicroStepSpec, ModuleSpec } from '../../domain/types';
import { useHub } from '../../platform/store/hubStore';
import { useProgress } from '../../store/progressStore';
import { MathFormula } from '../common/MathFormula';
import { RichText } from '../common/RichText';
import { Surface } from '../common/Surface';
import { ConceptCallout } from './ConceptCallout';
import { InlineQuizCheck } from './InlineQuizCheck';
import { WorkedExampleCard } from './WorkedExampleCard';

export interface MicroStepStreamProps {
  module: ModuleSpec;
  lesson: LessonSpec;
  nextLesson: LessonSpec | null;
  stepRefs: React.MutableRefObject<Record<number, HTMLElement | null>>;
  predictionChoiceByStep?: Readonly<Record<string, string>>;
  onPredictionPick?: (stepId: string, option: string) => void;
}

function extractHintsAndSolution(step: MicroStepSpec): {
  hints: string[];
  solutionSummary?: string;
  solutionLatex?: string;
} {
  const ch = step.challenge;
  if (!ch || ch.type === 'quiz') return { hints: [] };

  switch (ch.type) {
    case 'algebra':
      return {
        hints: ch.hints,
        solutionSummary: ch.solutionExpression,
      };
    case 'schema-mapper':
      return {
        hints: ch.hints,
        solutionSummary: ch.expectedTables
          .map(
            (t) =>
              `${t.name}(${t.columns
                .map((c) => (t.primaryKey.includes(c) ? `[PK] ${c}` : c))
                .join(', ')})`,
          )
          .join(' ; '),
      };
    case 'cardinality-toggle':
      return {
        hints: [ch.hint],
        solutionSummary: `${ch.leftEntityName} (${ch.expectedLeftMinMax[0]},${ch.expectedLeftMinMax[1]}) — ${ch.relationshipName} — (${ch.expectedRightMinMax[0]},${ch.expectedRightMinMax[1]}) ${ch.rightEntityName}`,
      };
    case 'eer-validator':
      return {
        hints: [ch.sampleCaseDescription],
        solutionSummary: `Chuyên biệt hóa (${ch.expectedDisjointness}) kết hợp tham gia ${
          ch.expectedCompleteness === 'total' ? 'Toàn bộ (nét đôi)' : 'Bộ phận (nét đơn)'
        }. ${ch.explanation}`,
      };
    case 'anomaly-sim':
      return {
        hints: [ch.goalDescription],
      };
    case 'fd-norm':
      return {
        hints: ch.hints,
        solutionSummary:
          ch.mode === 'closure' && ch.expectedClosure
            ? `{${ch.seedClosureTarget?.join(', ') ?? ''}}+ = {${ch.expectedClosure.join(', ')}}`
            : ch.mode === 'candidate-keys' && ch.expectedKeys
              ? `Các khóa dự tuyển: ${ch.expectedKeys.map((k) => `{${k.join(', ')}}`).join(' ; ')}`
              : ch.expectedHighestNormalForm
                ? `Dạng chuẩn cao nhất: ${ch.expectedHighestNormalForm}`
                : undefined,
      };
    case 'sql':
      return {
        hints: ch.hints,
        solutionSummary: ch.solutionSql,
      };
    case 'stats-numeric':
      return {
        hints: ch.hints,
        solutionSummary: ch.solutionSummary,
        solutionLatex: ch.solutionLatex,
      };
    case 'dsa-trace':
      return {
        hints: ch.hints,
        solutionSummary: ch.solutionSummary,
      };
  }
}

export const MicroStepStream: React.FC<MicroStepStreamProps> = ({
  module,
  lesson,
  nextLesson,
  stepRefs,
  predictionChoiceByStep: controlledPredictionChoiceByStep,
  onPredictionPick,
}) => {
  const {
    state,
    selectLesson,
    getActiveStepIndex,
    setActiveStepIndex,
    getUnlockedStepIndex,
    completeStep,
    isStepCompleted,
    isLessonCompleted,
    saveAnswer,
    getSavedAnswer,
  } = useProgress();

  const { state: hubState } = useHub();
  const [revealedHintCountByStep, setRevealedHintCountByStep] = useState<Record<string, number>>({});
  const [showSolutionByStep, setShowSolutionByStep] = useState<Record<string, boolean>>({});
  const [expandedDoneSteps, setExpandedDoneSteps] = useState<Record<string, boolean>>({});
  const [localPredictionChoiceByStep, setLocalPredictionChoiceByStep] = useState<Record<string, string>>({});
  const predictionChoiceByStep = controlledPredictionChoiceByStep ?? localPredictionChoiceByStep;
  const handlePickPrediction = (stepId: string, option: string) => {
    if (!controlledPredictionChoiceByStep) {
      setLocalPredictionChoiceByStep((prev) => ({ ...prev, [stepId]: option }));
    }
    onPredictionPick?.(stepId, option);
  };

  const activeStepIdx = getActiveStepIndex(lesson.id);
  const unlockedIdx = state.freeNavigationMode
    ? lesson.steps.length - 1
    : getUnlockedStepIndex(lesson.id);

  const visibleSteps = lesson.steps.slice(0, unlockedIdx + 1);
  const lessonDone = isLessonCompleted(lesson.id);

  const phaseBadgeStyle = (phase: MicroStepSpec['phaseLabel']) => {
    switch (phase) {
      case 'Vấn đề':
        return { bg: 'var(--warning-bg)', text: 'var(--warning-text)', border: 'var(--warning-border)' };
      case 'Khám phá':
        return { bg: 'var(--info-bg)', text: 'var(--info-text)', border: 'var(--info-border)' };
      case 'Lý thuyết UET':
        return { bg: 'var(--accent-soft)', text: 'var(--accent-primary)', border: 'var(--accent-border)' };
      case 'Gỡ bẫy':
        return { bg: 'var(--error-bg)', text: 'var(--error-text)', border: 'var(--error-border)' };
      case 'Thực hành':
        return { bg: 'var(--success-bg)', text: 'var(--success-text)', border: 'var(--success-border)' };
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Lesson Header */}
      <header
        className="pb-5 border-b space-y-2"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          <span
            className="font-semibold px-2 py-0.5 rounded"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            Chặng {module.order} · {module.sourceFile}
          </span>
          <span>{lesson.slideRange}</span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <ClockIcon className="w-3.5 h-3.5" aria-hidden />~{lesson.estimatedMinutes} phút
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
          <span className="tabular-nums mr-2" style={{ color: 'var(--accent-primary)' }}>
            {lesson.orderLabel}
          </span>
          {lesson.title}
        </h1>

        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {lesson.subtitle}
        </p>
      </header>

      {/* Progressive Micro-Steps */}
      <div className="space-y-6">
        {visibleSteps.map((step, idx) => {
          const isFocused = idx === activeStepIdx;
          const stepDone = isStepCompleted(step.id);
          const badge = phaseBadgeStyle(step.phaseLabel);
          const { hints, solutionSummary, solutionLatex } = extractHintsAndSolution(step);
          const hintLevel = revealedHintCountByStep[step.id] ?? 0;
          const showSolution = Boolean(showSolutionByStep[step.id]);

          const hasPredictionGate = Boolean(
            step.predictionPrompt && !predictionChoiceByStep[step.id] && !stepDone,
          );

          const stepBody = (
            <>
              {/* Step Top Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span
                    className="tabular-nums text-xs font-bold px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    Bước {idx + 1}/{lesson.steps.length}
                  </span>

                  <span
                    className="text-xs font-semibold px-2.5 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: badge.bg,
                      color: badge.text,
                      borderColor: badge.border,
                    }}
                  >
                    {step.phaseLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {stepDone && (
                    <span
                      className="inline-flex items-center gap-1 text-xs font-semibold"
                      style={{ color: 'var(--success-text)' }}
                    >
                      <CheckCircledIcon className="w-3.5 h-3.5" aria-hidden />
                      Đã nắm vững
                    </span>
                  )}

                  {!isFocused && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveStepIndex(lesson.id, idx);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <Crosshair1Icon className="w-3 h-3" aria-hidden />
                      <span>Đồng bộ bàn thực hành</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Step Title */}
              <h2 className="text-base sm:text-lg font-bold mb-3 leading-snug">{step.title}</h2>

              {/* Main Vietnamese + LaTeX Narrative */}
              <div className="text-sm sm:text-[15px] leading-[1.72] space-y-3" style={{ color: 'var(--text-primary)' }}>
                <RichText content={step.narrative} />
              </div>

              {/* Callouts */}
              {step.callouts && step.callouts.length > 0 && (
                <div className="mt-4 space-y-3">
                  {step.callouts.map((c, cIdx) => (
                    <ConceptCallout key={`${step.id}-callout-${cIdx}`} callout={c} />
                  ))}
                </div>
              )}

              {/* Deep Worked Exam Examples */}
              {step.workedExamples && step.workedExamples.length > 0 && (
                <div className="mt-4 space-y-3">
                  {step.workedExamples.map((ex, exIdx) => (
                    <WorkedExampleCard
                      key={ex.id}
                      example={ex}
                      defaultOpen={exIdx === 0}
                    />
                  ))}
                </div>
              )}

              {/* Predict-Then-Reveal ADHD Curiosity Gate */}
              {step.predictionPrompt && (
                <div
                  className="mt-4 rounded-xl p-4 border space-y-2.5"
                  style={{
                    backgroundColor: 'var(--coach-bg)',
                    borderColor: 'var(--coach-border)',
                  }}
                >
                  <div className="flex items-start gap-2">
                    <LightningBoltIcon className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--coach-text)' }} aria-hidden />
                    <div className="text-xs sm:text-sm font-semibold leading-relaxed" style={{ color: 'var(--coach-text)' }}>
                      Đoán nhanh trước khi mở lời giải: <RichText content={step.predictionPrompt.question} />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {step.predictionPrompt.options.map((opt) => {
                      const picked = predictionChoiceByStep[step.id] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePickPrediction(step.id, opt);
                          }}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer"
                          style={{
                            backgroundColor: picked ? 'var(--accent-primary)' : 'var(--bg-surface)',
                            color: picked ? '#FFFFFF' : 'var(--text-primary)',
                            borderColor: picked ? 'var(--accent-primary)' : 'var(--border-subtle)',
                          }}
                        >
                          <RichText content={opt} />
                        </button>
                      );
                    })}
                  </div>
                  {!hasPredictionGate && (
                    <div
                      className="p-2.5 rounded-lg text-xs sm:text-sm border"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <RichText content={step.predictionPrompt.revealNote} />
                    </div>
                  )}
                </div>
              )}

              {/* Challenge / Progression Action */}
              {!hasPredictionGate && step.challenge?.type === 'quiz' && (
                <InlineQuizCheck
                  stepId={step.id}
                  quiz={step.challenge}
                  savedOptionId={getSavedAnswer(step.id)}
                  isCompleted={stepDone}
                  onSaveChoice={(optId) => saveAnswer(step.id, optId)}
                  onSolved={() => completeStep(lesson.id, step.id, idx, lesson.steps.length)}
                />
              )}

              {!hasPredictionGate && step.challenge && step.challenge.type !== 'quiz' && (
                <div
                  className="mt-4 rounded-xl p-4 border space-y-3"
                  style={{
                    backgroundColor: stepDone ? 'var(--success-bg)' : 'var(--accent-soft)',
                    borderColor: stepDone ? 'var(--success-border)' : 'var(--accent-border)',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <Component1Icon
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: stepDone ? 'var(--success-text)' : 'var(--accent-primary)' }}
                        aria-hidden
                      />
                      <div>
                        <div
                          className="text-xs font-bold uppercase tracking-wide mb-1"
                          style={{ color: stepDone ? 'var(--success-text)' : 'var(--accent-primary)' }}
                        >
                          {stepDone
                            ? 'Thử thách trên Bàn thực hành đã hoàn thành'
                            : 'Thực hành trực tiếp ở khung bên phải'}
                        </div>
                        <div className="text-sm font-medium leading-relaxed">
                          <RichText content={step.challenge.prompt} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Multi-tier Hints & Solution Reveal */}
                  {(hints.length > 0 || solutionSummary) && (
                    <div className="pt-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {hintLevel < hints.length && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setRevealedHintCountByStep((prev) => ({
                                ...prev,
                                [step.id]: (prev[step.id] ?? 0) + 1,
                              }));
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer tabular-nums"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              color: 'var(--text-primary)',
                              border: '1px solid var(--border-strong)',
                            }}
                          >
                            <QuestionMarkCircledIcon className="w-3.5 h-3.5" aria-hidden />
                            <span>Xem gợi ý {hintLevel + 1}/{hints.length}</span>
                          </button>
                        )}

                        {solutionSummary && !showSolution && (hintLevel >= hints.length || stepDone) && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowSolutionByStep((prev) => ({ ...prev, [step.id]: true }));
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              color: 'var(--accent-primary)',
                              border: '1px solid var(--accent-border)',
                            }}
                          >
                            <EyeOpenIcon className="w-3.5 h-3.5" aria-hidden />
                            <span>Xem lời giải chuẩn</span>
                          </button>
                        )}
                      </div>

                      {hints.slice(0, hintLevel).map((h, hIdx) => (
                        <div
                          key={`${step.id}-hint-${hIdx}`}
                          className="p-2.5 rounded-lg text-xs sm:text-sm border"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <span className="font-bold mr-1.5" style={{ color: 'var(--accent-primary)' }}>
                            Gợi ý {hIdx + 1}:
                          </span>
                          <RichText content={h} />
                        </div>
                      ))}

                      {showSolution && solutionSummary && (
                        <div
                          className="p-3 rounded-lg text-xs sm:text-sm border space-y-1.5"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-strong)',
                          }}
                        >
                          <div className="font-bold text-xs uppercase tracking-wide" style={{ color: 'var(--accent-primary)' }}>
                            Lời giải tham khảo chuẩn UET:
                          </div>
                          {solutionLatex ? (
                            <MathFormula tex={solutionLatex} displayMode />
                          ) : (
                            <div className="font-mono text-xs sm:text-sm break-words">
                              {solutionSummary}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {stepDone && idx < lesson.steps.length - 1 && (
                    <div className="pt-2 flex justify-end">
                      <Button
                        type="button"
                        variant="accent"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedDoneSteps((prev) => {
                            if (!(step.id in prev)) return prev;
                            const next = { ...prev };
                            delete next[step.id];
                            return next;
                          });
                          setActiveStepIndex(lesson.id, idx + 1);
                          const nextEl = stepRefs.current[idx + 1];
                          if (nextEl && typeof nextEl.scrollIntoView === 'function') {
                            nextEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }}
                        className="cursor-pointer"
                      >
                        <span>Sang Bước {idx + 2} (đồng bộ bàn thực hành)</span>
                        <ArrowRightIcon className="w-3.5 h-3.5" aria-hidden />
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Narrative-only Step Unlock Button */}
              {!step.challenge && (
                <div className="mt-5 pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {idx < lesson.steps.length - 1
                      ? 'Đọc kỹ và thử tương tác ở khung bên phải trước khi sang bước kế tiếp.'
                      : 'Bạn đã đi tới bước tổng kết của bài học này.'}
                  </span>
                  <Button
                    type="button"
                    variant={stepDone ? 'glass' : 'accent'}
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedDoneSteps((prev) => {
                        if (!(step.id in prev)) return prev;
                        const next = { ...prev };
                        delete next[step.id];
                        return next;
                      });
                      completeStep(lesson.id, step.id, idx, lesson.steps.length, true);
                    }}
                    className="cursor-pointer shrink-0"
                  >
                    <span>
                      {idx < lesson.steps.length - 1
                        ? stepDone
                          ? 'Xem bước tiếp theo'
                          : 'Tiếp tục bước tiếp theo'
                        : stepDone
                          ? 'Đã hoàn thành bài học'
                          : 'Đánh dấu hoàn thành bài'}
                    </span>
                    <ArrowRightIcon className="w-3.5 h-3.5" aria-hidden />
                  </Button>
                </div>
              )}
            </>
          );

          if (hubState.focusMode && stepDone) {
            const isStepExpanded = expandedDoneSteps[step.id] ?? isFocused;
            return (
              <div
                key={step.id}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
              >
                <Collapsible
                  open={isStepExpanded}
                  onOpenChange={(nextOpen) => {
                    setExpandedDoneSteps((prev) => ({ ...prev, [step.id]: nextOpen }));
                    if (nextOpen) {
                      setActiveStepIndex(lesson.id, idx);
                    }
                  }}
                >
                  <CollapsibleTrigger
                    className="rounded-xl cursor-pointer border transition-colors"
                    style={{
                      backgroundColor: 'var(--success-bg)',
                      borderColor: 'var(--success-border)',
                    }}
                    glass={{ radius: 12, blur: 1, refraction: 40, bezel: 12 }}
                  >
                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <CheckCircledIcon
                          className="w-4 h-4 shrink-0"
                          style={{ color: 'var(--success-text)' }}
                          aria-hidden
                        />
                        <span
                          className="tabular-nums text-xs font-bold shrink-0"
                          style={{ color: 'var(--success-text)' }}
                        >
                          Bước {idx + 1}
                        </span>
                        <span
                          className="text-xs sm:text-sm font-semibold truncate"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {step.title}
                        </span>
                      </div>
                      <span
                        className="text-xs font-semibold shrink-0"
                        style={{ color: 'var(--success-text)' }}
                      >
                        {isStepExpanded ? 'Thu gọn' : 'Mở lại'}
                      </span>
                    </div>
                  </CollapsibleTrigger>

                  <CollapsiblePanel keepMounted className="mt-2 rounded-2xl" glass={{ radius: 16, blur: 1 }}>
                    <div
                      onClick={() => {
                        if (activeStepIdx !== idx) {
                          setActiveStepIndex(lesson.id, idx);
                        }
                      }}
                      className="p-1 sm:p-2"
                    >
                      {stepBody}
                    </div>
                  </CollapsiblePanel>
                </Collapsible>
              </div>
            );
          }

          return (
            <Surface
              key={step.id}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              onClick={() => {
                if (activeStepIdx !== idx) {
                  setActiveStepIndex(lesson.id, idx);
                }
              }}
              className="animate-step-reveal rounded-2xl p-5 sm:p-6 border transition-all"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: isFocused ? 'var(--accent-primary)' : 'var(--border-subtle)',
                boxShadow: isFocused ? 'var(--shadow-md)' : 'var(--shadow-sm)',
              }}
            >
              {stepBody}
            </Surface>
          );
        })}
      </div>

      {/* Lesson Completion Banner -> Next Lesson */}
      {lessonDone && (
        <div
          className="animate-step-reveal rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--success-bg)',
            borderColor: 'var(--success-border)',
          }}
        >
          <div className="flex items-start gap-3">
            <StarIcon className="w-5 h-5 mt-0.5 shrink-0" style={{ color: 'var(--success-text)' }} aria-hidden />
            <div>
              <div className="text-sm font-bold tabular-nums" style={{ color: 'var(--success-text)' }}>
                Hoàn thành {lesson.orderLabel}: {lesson.title}
              </div>
              <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {nextLesson
                  ? `Sẵn sàng tiếp tục sang ${nextLesson.orderLabel}: ${nextLesson.title}`
                  : 'Chúc mừng bạn đã hoàn thành trọn vẹn lộ trình học phần này!'}
              </p>
            </div>
          </div>

          {nextLesson && (
            <Button
              type="button"
              variant="accent"
              onClick={() => selectLesson(nextLesson.id)}
              className="cursor-pointer shrink-0"
            >
              <span>Sang {nextLesson.orderLabel}</span>
              <ArrowRightIcon className="w-4 h-4" aria-hidden />
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
