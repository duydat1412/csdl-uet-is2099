import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircledIcon,
  ClipboardIcon,
  ClockIcon,
  MagicWandIcon,
  PaperPlaneIcon,
  ResetIcon,
  ShuffleIcon,
  StarFilledIcon,
} from '@radix-ui/react-icons';
import { Surface } from '@/components/common/Surface';
import {
  AlertDialog,
  AlertDialogActions,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/liqui/alert-dialog';
import { Button } from '@/components/ui/liqui/button';
import { Progress, ProgressLabel, ProgressTrack } from '@/components/ui/liqui/progress';
import { Radio, RadioGroup, RadioLabel } from '@/components/ui/liqui/radio-group';
import { ToastProvider, Toaster, useToast } from '@/components/ui/liqui/toast';
import { EssayRubricFeedback } from '../../components/workbench/EssayRubricFeedback';
import {
  extractPlainTextFromHtml,
  RichEssayEditor,
} from '../../components/workbench/RichEssayEditor';
import {
  applyEssayEdit,
  closeEssayAttempt,
  computeEssayExamScore,
  computeEssayExamTotalUnits,
  formatEssayExamScore,
  hydrateEssayAttempt,
  startEssayAttempt,
} from '../../domain/essay/examAttempt';
import { buildBlankGrade } from '../../domain/essay/rubric';
import type {
  EssayExamAttempt,
  EssayExamMode,
  EssayGrade,
  EssayQuestion,
  EssayStudySpec,
} from '../../domain/essay/types';
import {
  clearEssayAttempt,
  readEssayAttempt,
  writeEssayAttempt,
} from '../essay/examAttemptStorage';
import {
  describeEssayError,
  requestEssayGrade,
} from '../essay/gradeEssayClient';
import { useHub } from '../store/hubStore';

export interface EssayExamArenaProps {
  courseId: string;
  study: EssayStudySpec;
}

type PendingDiscardAction =
  | { type: 'redraw' }
  | { type: 'new-attempt' }
  | { type: 'switch-mode'; mode: EssayExamMode }
  | null;

const MODE_OPTIONS: ReadonlyArray<{
  mode: EssayExamMode;
  label: string;
  desc: string;
}> = [
  {
    mode: 'exam',
    label: 'Thi thử',
    desc: 'Ẩn từ khóa & barem đến khi nộp bài',
  },
  {
    mode: 'guided',
    label: 'Luyện đề có gợi ý',
    desc: 'Mở danh sách từ khóa trong lúc viết',
  },
];

function formatMmSs(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function summarizeGradeSource(
  grades: EssayGrade[],
): 'groq' | 'self' | 'mixed' {
  const nonBlank = grades.filter((g) => g.source !== 'blank');
  const hasGroq = nonBlank.some((g) => g.source === 'groq');
  const hasSelf = nonBlank.some((g) => g.source === 'self');
  if (hasGroq && hasSelf) return 'mixed';
  if (hasGroq) return 'groq';
  return 'self';
}

function formatSourceLabel(source: 'groq' | 'self' | 'mixed'): string {
  switch (source) {
    case 'groq':
      return 'Groq';
    case 'mixed':
      return 'Kết hợp';
    default:
      return 'Tự chấm';
  }
}

export const EssayExamArena: React.FC<EssayExamArenaProps> = (props) => (
  <ToastProvider>
    <EssayExamArenaInner {...props} />
    <Toaster />
  </ToastProvider>
);

const EssayExamArenaInner: React.FC<EssayExamArenaProps> = ({ courseId, study }) => {
  const { recordEssayExamAttempt } = useHub();
  const toast = useToast();
  const [selectedMode, setSelectedMode] = useState<EssayExamMode>('exam');
  const [attempt, setAttempt] = useState<EssayExamAttempt | null>(() => {
    const saved = readEssayAttempt(courseId);
    if (!saved) return null;
    return hydrateEssayAttempt(saved, Date.now()).attempt;
  });
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [pendingDiscard, setPendingDiscard] = useState<PendingDiscardAction>(null);
  const [gradingQuestionIds, setGradingQuestionIds] = useState<Record<string, boolean>>({});
  const [errorByQuestion, setErrorByQuestion] = useState<Record<string, string | undefined>>({});
  const [forceSelfByQuestion, setForceSelfByQuestion] = useState<Record<string, boolean>>({});

  const abortControllersRef = useRef<Record<string, AbortController | undefined>>({});
  const gradingBatchRef = useRef<AbortController | null>(null);
  const activeAttemptRef = useRef(attempt);
  activeAttemptRef.current = attempt;
  const discardTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const saved = readEssayAttempt(courseId);
    const hydrated = saved ? hydrateEssayAttempt(saved, Date.now()).attempt : null;
    setAttempt(hydrated);
    if (hydrated) {
      setSelectedMode(hydrated.mode);
    }
    setPendingDiscard(null);
    setGradingQuestionIds({});
    setErrorByQuestion({});
    setForceSelfByQuestion({});
  }, [courseId]);

  useEffect(() => {
    if (!attempt) {
      clearEssayAttempt(courseId);
      return;
    }
    writeEssayAttempt(courseId, attempt);
  }, [courseId, attempt]);

  useEffect(() => {
    return () => {
      gradingBatchRef.current?.abort();
      Object.values(abortControllersRef.current).forEach((c) => c?.abort());
    };
  }, []);

  useEffect(() => {
    if (!attempt || attempt.phase !== 'writing') return;

    const tick = () => {
      const current = Date.now();
      setNowMs(current);
      if (current >= attempt.deadlineAtMs) {
        setAttempt((prev) =>
          prev && prev.id === attempt.id && prev.phase === 'writing'
            ? closeEssayAttempt(prev, prev.deadlineAtMs)
            : prev,
        );
      }
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [attempt?.id, attempt?.phase, attempt?.deadlineAtMs]);

  const questionIds = study.questions.map((q) => q.id);

  const startFreshAttempt = (mode: EssayExamMode) => {
    gradingBatchRef.current?.abort();
    gradingBatchRef.current = null;
    Object.values(abortControllersRef.current).forEach((c) => c?.abort());
    abortControllersRef.current = {};
    const fresh = startEssayAttempt(questionIds, mode, Date.now());
    activeAttemptRef.current = fresh;
    setSelectedMode(mode);
    setNowMs(Date.now());
    setAttempt(fresh);
    setPendingDiscard(null);
    setGradingQuestionIds({});
    setErrorByQuestion({});
    setForceSelfByQuestion({});
  };

  const captureDiscardTrigger = (event?: React.MouseEvent<HTMLElement>) => {
    if (event?.currentTarget instanceof HTMLElement) {
      discardTriggerRef.current = event.currentTarget;
    } else if (document.activeElement instanceof HTMLElement) {
      discardTriggerRef.current = document.activeElement;
    }
  };

  const requestModeChange = (mode: EssayExamMode, event?: React.MouseEvent<HTMLElement>) => {
    if (!attempt || attempt.phase !== 'writing') {
      setSelectedMode(mode);
      return;
    }
    if (attempt.mode === mode) return;
    captureDiscardTrigger(event);
    setPendingDiscard({ type: 'switch-mode', mode });
  };

  const confirmDiscard = () => {
    if (!pendingDiscard) return;
    if (pendingDiscard.type === 'switch-mode') {
      startFreshAttempt(pendingDiscard.mode);
    } else {
      startFreshAttempt(selectedMode);
    }
  };

  const handleEditDraft = (questionId: string, value: string) => {
    setAttempt((prev) => (prev ? applyEssayEdit(prev, questionId, value, Date.now()) : prev));
  };

  const handleCloseAttempt = () => {
    setPendingDiscard(null);
    setAttempt((prev) => (prev ? closeEssayAttempt(prev, Date.now()) : prev));
  };

  const gradeSingleQuestion = async (question: EssayQuestion, snapshotAttempt: EssayExamAttempt) => {
    const active = activeAttemptRef.current;
    if (active?.id !== snapshotAttempt.id || active.phase !== 'closed') return;
    const draftRaw = snapshotAttempt.drafts[question.id] ?? '';
    const draftText = extractPlainTextFromHtml(draftRaw);
    if (draftText.trim().length === 0 || abortControllersRef.current[question.id]) return;

    const controller = new AbortController();
    abortControllersRef.current[question.id] = controller;

    setGradingQuestionIds((prev) => ({ ...prev, [question.id]: true }));
    setErrorByQuestion((prev) => ({ ...prev, [question.id]: undefined }));

    const response = await requestEssayGrade(
      {
        questionId: question.id,
        rubricVersion: question.rubricVersion,
        answer: draftText,
      },
      controller.signal,
    );

    if (controller.signal.aborted || activeAttemptRef.current?.id !== snapshotAttempt.id) {
      return;
    }

    delete abortControllersRef.current[question.id];
    setGradingQuestionIds((prev) => ({ ...prev, [question.id]: false }));

    if (response.ok) {
      setForceSelfByQuestion((prev) => ({ ...prev, [question.id]: false }));
      setAttempt((prev) =>
        prev && prev.id === snapshotAttempt.id && prev.phase === 'closed'
          ? {
              ...prev,
              grades: { ...prev.grades, [question.id]: response.grade },
            }
          : prev,
      );
    } else {
      const msg = describeEssayError(response.code, response.message);
      setErrorByQuestion((prev) => ({ ...prev, [question.id]: msg }));
      setForceSelfByQuestion((prev) => ({ ...prev, [question.id]: true }));
    }
  };

  const handleGradeAllWithGroq = async () => {
    if (attempt?.phase !== 'closed' || gradingBatchRef.current) return;
    const snapshot = attempt;
    const batch = new AbortController();
    gradingBatchRef.current = batch;

    try {
      for (const id of snapshot.questionIds) {
        if (batch.signal.aborted) break;
        const question = study.questions.find((q) => q.id === id);
        const grade = activeAttemptRef.current?.grades[id];
        if (question && grade?.rubricVersion !== question.rubricVersion) {
          await gradeSingleQuestion(question, snapshot);
        }
      }
    } finally {
      if (gradingBatchRef.current === batch) gradingBatchRef.current = null;
    }
  };

  const handleConfirmSelfGrade = (questionId: string, grade: EssayGrade) => {
    if (attempt?.phase !== 'closed') return;
    abortControllersRef.current[questionId]?.abort();
    delete abortControllersRef.current[questionId];
    setGradingQuestionIds((prev) => ({ ...prev, [questionId]: false }));
    setErrorByQuestion((prev) => ({ ...prev, [questionId]: undefined }));
    setForceSelfByQuestion((prev) => ({ ...prev, [questionId]: false }));
    setAttempt((prev) =>
      prev?.id === attempt.id && prev.phase === 'closed'
        ? {
            ...prev,
            grades: {
              ...prev.grades,
              [questionId]: grade,
            },
          }
        : prev,
    );
  };

  const drawnQuestions: EssayQuestion[] = attempt
    ? attempt.questionIds
        .map((id) => study.questions.find((q) => q.id === id))
        .filter((q): q is EssayQuestion => Boolean(q))
    : [];

  const effectiveGrades: Record<string, EssayGrade | undefined> = {};
  if (attempt && attempt.phase !== 'writing') {
    for (const q of drawnQuestions) {
      const text = extractPlainTextFromHtml(attempt.drafts[q.id] ?? '').trim();
      if (text.length === 0) {
        effectiveGrades[q.id] = buildBlankGrade(q);
      } else {
        effectiveGrades[q.id] = attempt.grades[q.id];
      }
    }
  }

  const bothBlank =
    Boolean(attempt && attempt.phase !== 'writing') &&
    drawnQuestions.length === study.exam.questionCount &&
    drawnQuestions.every(
      (q) => extractPlainTextFromHtml(attempt!.drafts[q.id] ?? '').trim().length === 0,
    );

  const allNonBlankHaveFreshGrade =
    Boolean(attempt && attempt.phase !== 'writing') &&
    !bothBlank &&
    drawnQuestions.length === study.exam.questionCount &&
    drawnQuestions.every((q) => {
      const text = extractPlainTextFromHtml(attempt!.drafts[q.id] ?? '').trim();
      if (text.length === 0) return true;
      const g = effectiveGrades[q.id];
      return Boolean(g && g.source !== 'blank' && g.rubricVersion === q.rubricVersion);
    });

  const resolvedGradesList = drawnQuestions
    .map((q) => effectiveGrades[q.id])
    .filter((g): g is EssayGrade => Boolean(g));
  const totalUnits = computeEssayExamTotalUnits(resolvedGradesList);
  const formattedScore = formatEssayExamScore(totalUnits);
  const combinedSource = summarizeGradeSource(resolvedGradesList);
  const isGrading = Object.values(gradingQuestionIds).some(Boolean);
  const needsDiscardConfirmation = Boolean(
    attempt &&
      (attempt.phase === 'writing' || (attempt.phase === 'closed' && !bothBlank)),
  );

  const requestNewAttempt = (
    source: 'redraw' | 'new-attempt',
    event?: React.MouseEvent<HTMLElement>,
  ) => {
    if (!needsDiscardConfirmation) {
      startFreshAttempt(selectedMode);
      return;
    }
    captureDiscardTrigger(event);
    setPendingDiscard({ type: source });
  };

  const discardDescription = (() => {
    if (attempt?.phase === 'closed') {
      if (isGrading) {
        return 'Lượt đã nộp này đang chờ chấm và chưa lưu vào Dashboard. Tạo lượt mới sẽ hủy yêu cầu chấm hiện tại và xóa bài viết cùng kết quả chưa lưu.';
      }
      return 'Lượt đã nộp này chưa được lưu vào Dashboard. Tạo lượt mới sẽ xóa bài viết và toàn bộ kết quả chấm chưa lưu.';
    }
    return 'Bài nháp và thời gian đang làm sẽ bị thay bằng lượt mới.';
  })();

  const handleSaveToDashboard = () => {
    if (attempt?.phase !== 'closed' || !allNonBlankHaveFreshGrade || isGrading || gradingBatchRef.current) {
      return;
    }
    recordEssayExamAttempt({
      id: attempt.id,
      courseId,
      paperId: study.exam.id,
      mcqScore: 0,
      mcqTotal: 0,
      selfWrittenPoints: computeEssayExamScore(resolvedGradesList),
      writtenTotal: study.exam.totalPoints,
      questionIds: [...attempt.questionIds],
      mode: attempt.mode,
      gradeSource: combinedSource,
      totalUnits,
    });
    setAttempt((prev) =>
      prev && prev.id === attempt.id ? { ...prev, phase: 'saved' } : prev,
    );
    toast.add({
      title: 'Đã lưu kết quả vào Dashboard',
      description: `Tổng điểm luyện tập: ${formattedScore}/10 (${formatSourceLabel(combinedSource)})`,
    });
  };

  const remainingMs = attempt ? hydrateEssayAttempt(attempt, nowMs).remainingMs : 0;

  return (
    <div
      data-testid="essay-exam-arena"
      data-attempt-id={attempt?.id ?? ''}
      className="w-full min-w-0 mx-auto max-w-[1160px] px-3 sm:px-6 py-5 sm:py-7 space-y-5 pb-24"
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      <Surface className="p-4 sm:p-6 space-y-4 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
              <ClipboardIcon className="w-4 h-4 shrink-0" aria-hidden />
              <span>Đề luyện theo cấu hình lớp · Điểm luyện tập</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-bold tracking-tight">
              Đề bốc ngẫu nhiên {study.exam.questionCount}/{study.questions.length} câu · {study.exam.durationMinutes} phút
            </h1>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              Mỗi câu 5.00 điểm (tổng {study.exam.totalPoints} điểm). Chấm dựa trên ý chính, lập luận và diễn đạt sau khi nộp bài.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {attempt && (
              <div
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-bold tabular-nums"
                style={{
                  backgroundColor: remainingMs < 600_000 && attempt.phase === 'writing' ? 'var(--error-bg)' : 'var(--bg-subtle)',
                  borderColor: remainingMs < 600_000 && attempt.phase === 'writing' ? 'var(--error-border)' : 'var(--border-subtle)',
                  color: remainingMs < 600_000 && attempt.phase === 'writing' ? 'var(--error-text)' : 'var(--text-primary)',
                }}
              >
                <ClockIcon className="w-4 h-4" aria-hidden />
                <span>{formatMmSs(remainingMs)}</span>
              </div>
            )}

            {attempt && (
              <Button
                type="button"
                variant="accent"
                size="sm"
                onClick={(e) => requestNewAttempt('redraw', e)}
                className="min-h-[44px] sm:min-h-[38px] text-xs font-bold cursor-pointer"
              >
                <ShuffleIcon className="w-4 h-4" aria-hidden />
                <span>Bốc đề mới</span>
              </Button>
            )}
          </div>
        </div>

        {/* Mode selection: RadioGroup with descriptions before start; mode switch buttons with AlertDialog while writing */}
        {!attempt || attempt.phase !== 'writing' ? (
          <div className="pt-3 border-t space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
            <span className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
              Chế độ làm đề:
            </span>
            <RadioGroup
              value={selectedMode}
              aria-label="Chế độ làm đề"
              onValueChange={(val) => {
                if (val === 'exam' || val === 'guided') {
                  setSelectedMode(val);
                }
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
            >
              {MODE_OPTIONS.map((item) => {
                const active = selectedMode === item.mode;
                const radioId = `essay-mode-${item.mode}`;
                return (
                  <RadioLabel
                    key={item.mode}
                    htmlFor={radioId}
                    className="p-3 rounded-xl border flex items-start gap-2.5 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      borderColor: active ? 'var(--accent-border)' : 'var(--border-subtle)',
                    }}
                  >
                    <Radio id={radioId} value={item.mode} className="mt-0.5" />
                    <span className="flex flex-col min-w-0">
                      <span
                        className="text-xs font-bold"
                        style={{ color: active ? 'var(--accent-primary)' : 'var(--text-primary)' }}
                      >
                        {item.label}
                      </span>
                      <span className="text-[11px] font-normal" style={{ color: 'var(--text-secondary)' }}>
                        {item.desc}
                      </span>
                    </span>
                  </RadioLabel>
                );
              })}
            </RadioGroup>
          </div>
        ) : (
          <div
            className="flex flex-wrap items-center gap-2 pt-3 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <span className="text-xs font-semibold mr-1" style={{ color: 'var(--text-muted)' }}>
              Chế độ đang làm:
            </span>
            {MODE_OPTIONS.map((item) => {
              const active = attempt.mode === item.mode;
              return (
                <Button
                  key={item.mode}
                  type="button"
                  variant={active ? 'accent' : 'glass'}
                  size="sm"
                  aria-pressed={active}
                  onClick={(e) => requestModeChange(item.mode, e)}
                  title={item.desc}
                  className="text-xs font-semibold cursor-pointer"
                >
                  {item.label}
                </Button>
              );
            })}
          </div>
        )}

        <AlertDialog
          open={Boolean(pendingDiscard)}
          onOpenChange={(open) => {
            if (!open) setPendingDiscard(null);
          }}
        >
          <AlertDialogContent
            data-testid="essay-discard-dialog"
            finalFocus={() => {
              const target = discardTriggerRef.current;
              return target && target.isConnected ? target : true;
            }}
          >
            <AlertDialogTitle>Xác nhận bỏ lượt hiện tại?</AlertDialogTitle>
            <AlertDialogDescription>
              {discardDescription}
            </AlertDialogDescription>
            <AlertDialogActions>
              <AlertDialogClose nativeButton={false} render={<Button variant="glass">Hủy</Button>} />
              <Button variant="danger" onClick={confirmDiscard}>
                Xác nhận
              </Button>
            </AlertDialogActions>
          </AlertDialogContent>
        </AlertDialog>
      </Surface>

      {!attempt ? (
        <Surface className="p-6 text-center space-y-3">
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Chọn chế độ <strong>Thi thử</strong> hoặc <strong>Luyện đề có gợi ý</strong> ở trên, rồi bấm <strong>Bắt đầu làm đề</strong> để bốc ngẫu nhiên 2 câu trong 9 câu và bắt đầu đếm 60 phút.
          </p>
          <Button
            type="button"
            variant="accent"
            size="md"
            onClick={() => startFreshAttempt(selectedMode)}
            className="min-h-[44px] text-sm font-bold cursor-pointer"
          >
            <ShuffleIcon className="w-4 h-4" aria-hidden />
            <span>Bắt đầu làm đề</span>
          </Button>
        </Surface>
      ) : (
        <div className="space-y-5">
          {attempt.phase === 'closed' && !bothBlank && (
            <Surface className="p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Bài viết và tiêu chí chấm sẽ được gửi tới Groq khi bạn bấm Chấm bằng Groq. Các câu bỏ trống nhận 0 điểm và không gọi API.
                </p>
                <Button
                  type="button"
                  variant="accent"
                  size="sm"
                  onClick={handleGradeAllWithGroq}
                  disabled={isGrading || allNonBlankHaveFreshGrade}
                  className="min-h-[44px] sm:min-h-[38px] text-xs font-bold cursor-pointer shrink-0"
                >
                  <PaperPlaneIcon className="w-3.5 h-3.5" aria-hidden />
                  <span>Chấm toàn bài bằng Groq</span>
                </Button>
              </div>
              {isGrading && (
                <Progress value={null} aria-label="Đang chấm bài với Groq">
                  <div className="flex items-center justify-between text-xs">
                    <ProgressLabel>Đang gửi bài tới Groq để chấm theo barem...</ProgressLabel>
                  </div>
                  <ProgressTrack />
                </Progress>
              )}
            </Surface>
          )}

          {drawnQuestions.map((question, idx) => {
            const draftValue = attempt.drafts[question.id] ?? '';
            const isWriting = attempt.phase === 'writing';
            const isBlankClosed =
              !isWriting && extractPlainTextFromHtml(draftValue).trim().length === 0;
            const currentGrade = effectiveGrades[question.id];
            const errMsg = errorByQuestion[question.id];
            const isBusy = Boolean(gradingQuestionIds[question.id]);
            const isGradeStale = Boolean(
              currentGrade &&
                currentGrade.source !== 'blank' &&
                currentGrade.rubricVersion !== question.rubricVersion,
            );

            return (
              <div
                key={`${attempt.id}-${question.id}`}
                data-testid="exam-question-card"
                data-question-id={question.id}
              >
                <Surface className="p-4 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        Câu {idx + 1} · Ngân hàng Câu {question.sourceNumber} (5.00 điểm)
                      </span>
                      <h2
                        data-testid="exam-question-heading"
                        className="text-sm sm:text-base font-bold leading-snug"
                      >
                        {question.prompt}
                      </h2>
                    </div>

                    {attempt.phase === 'closed' && !isBlankClosed && (
                      <Button
                        type="button"
                        variant="accent"
                        size="sm"
                        disabled={isBusy}
                        onClick={() => gradeSingleQuestion(question, attempt)}
                        className="text-xs font-bold cursor-pointer shrink-0"
                      >
                        <PaperPlaneIcon className="w-3.5 h-3.5" aria-hidden />
                        <span>{isBusy ? 'Đang chấm...' : 'Chấm câu này bằng Groq'}</span>
                      </Button>
                    )}
                  </div>

                  {isWriting && attempt.mode === 'guided' && (
                    <Surface tone="subtle" className="rounded-xl p-3 space-y-2">
                      <div className="text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                        Từ khóa gợi ý (Chế độ luyện đề có gợi ý)
                      </div>
                      <div className="space-y-1.5">
                        {question.blocks.map((b) => (
                          <div key={b.id} className="text-xs">
                            <span className="font-semibold">{b.label}: </span>
                            <span style={{ color: 'var(--text-secondary)' }}>
                              {b.keywords.join(' · ')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </Surface>
                  )}

                  <RichEssayEditor
                    ariaLabel={`Bài làm Câu ${idx + 1} (Câu ${question.sourceNumber})`}
                    valueHtml={draftValue}
                    disabled={!isWriting}
                    minHeightClassName="min-h-[180px]"
                    onChange={({ html }) => {
                      if (isWriting) {
                        handleEditDraft(question.id, html);
                      }
                    }}
                    placeholder={
                      isWriting
                        ? 'Viết câu trả lời tự luận của bạn tại đây...'
                        : 'Bài viết đã khóa sau khi nộp.'
                    }
                  />

                  {!isWriting && isBlankClosed && (
                    <Surface tone="subtle" className="rounded-xl p-3 text-xs font-medium">
                      <span style={{ color: 'var(--text-secondary)' }}>
                        Câu này bị bỏ trống nên nhận 0.00 / 5.00 điểm (không gọi API chấm bài).
                      </span>
                    </Surface>
                  )}

                  {attempt.phase === 'closed' && errMsg && (
                    <Surface
                      tone="coach"
                      role="status"
                      className="rounded-xl p-3 text-xs flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="flex-1 min-w-0">{errMsg}</span>
                      <Button
                        type="button"
                        variant="glass"
                        size="sm"
                        disabled={isBusy}
                        onClick={() => gradeSingleQuestion(question, attempt)}
                        className="font-bold cursor-pointer"
                      >
                        <ResetIcon className="w-3.5 h-3.5" aria-hidden />
                        <span>Thử lại</span>
                      </Button>
                    </Surface>
                  )}

                  {!isWriting && !isBlankClosed && (
                    <EssayRubricFeedback
                      question={question}
                      grade={currentGrade}
                      isStale={attempt.phase === 'closed' && isGradeStale}
                      displayMaxPoints={5}
                      forceSelfMode={Boolean(forceSelfByQuestion[question.id])}
                      onConfirmSelfGrade={attempt.phase === 'closed' ? (g) => handleConfirmSelfGrade(question.id, g) : undefined}
                    />
                  )}
                </Surface>
              </div>
            );
          })}

          <Surface className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {attempt.phase === 'writing' ? (
              <>
                <div className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Nháp của bạn được tự động giữ trên thiết bị. Khi bấm <strong>Nộp bài</strong> hoặc hết 60 phút, hệ thống chốt nháp để bắt đầu chấm theo barem.
                </div>
                <Button
                  type="button"
                  variant="accent"
                  size="md"
                  onClick={handleCloseAttempt}
                  className="min-h-[44px] text-sm font-bold cursor-pointer shrink-0"
                >
                  <CheckCircledIcon className="w-4 h-4" aria-hidden />
                  <span>Nộp bài</span>
                </Button>
              </>
            ) : bothBlank ? (
              <>
                <div className="space-y-1">
                  <div className="text-sm font-bold">
                    Lượt thi đã kết thúc với cả hai bài trắng
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Lượt trắng cả hai câu không ghi nhận điểm luyện tập vào Dashboard và không cộng Study Streak.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="accent"
                  size="md"
                  onClick={(e) => requestNewAttempt('new-attempt', e)}
                  className="min-h-[44px] text-sm font-bold cursor-pointer shrink-0"
                >
                  <ResetIcon className="w-4 h-4" aria-hidden />
                  <span>Bắt đầu lượt mới</span>
                </Button>
              </>
            ) : (
              <>
                <div className="flex items-start gap-3">
                  <StarFilledIcon className="w-5 h-5 mt-0.5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden />
                  <div>
                    <div className="text-sm font-bold tabular-nums">
                      Tổng điểm luyện tập: {formattedScore}/10
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {allNonBlankHaveFreshGrade
                        ? `Nguồn tổng hợp: ${formatSourceLabel(combinedSource)} · Chế độ: ${attempt.mode === 'guided' ? 'Luyện đề có gợi ý' : 'Thi thử'}`
                        : 'Hãy chấm Groq hoặc tự chấm xong các câu không bỏ trống để lưu vào Dashboard.'}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    variant="accent"
                    size="md"
                    disabled={!allNonBlankHaveFreshGrade || attempt.phase === 'saved' || isGrading}
                    onClick={handleSaveToDashboard}
                    className="min-h-[44px] text-sm font-bold cursor-pointer"
                  >
                    <MagicWandIcon className="w-4 h-4" aria-hidden />
                    <span>
                      {attempt.phase === 'saved'
                        ? 'Đã lưu kết quả vào Dashboard'
                        : 'Lưu kết quả'}
                    </span>
                  </Button>

                  <Button
                    type="button"
                    variant="glass"
                    size="md"
                    onClick={(e) => requestNewAttempt('new-attempt', e)}
                    className="min-h-[44px] text-sm font-semibold cursor-pointer"
                  >
                    <ResetIcon className="w-4 h-4" aria-hidden />
                    <span>Bắt đầu lượt mới</span>
                  </Button>
                </div>
              </>
            )}
          </Surface>
        </div>
      )}
    </div>
  );
};
