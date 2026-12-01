import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Dices,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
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
import { IosGlassSurface, ReadingGlassPanel } from '../ui/GlassPrimitives';

export interface EssayExamArenaProps {
  courseId: string;
  study: EssayStudySpec;
}

type PendingDiscardAction =
  | { type: 'redraw' }
  | { type: 'switch-mode'; mode: EssayExamMode }
  | null;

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

export const EssayExamArena: React.FC<EssayExamArenaProps> = ({ courseId, study }) => {
  const { recordEssayExamAttempt } = useHub();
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

  const requestModeChange = (mode: EssayExamMode) => {
    if (!attempt || attempt.phase !== 'writing') {
      setSelectedMode(mode);
      return;
    }
    if (attempt.mode === mode) return;
    setPendingDiscard({ type: 'switch-mode', mode });
  };

  const requestRedraw = () => {
    if (!attempt || attempt.phase !== 'writing') {
      startFreshAttempt(selectedMode);
      return;
    }
    setPendingDiscard({ type: 'redraw' });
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
  };

  const remainingMs = attempt ? hydrateEssayAttempt(attempt, nowMs).remainingMs : 0;

  return (
    <div className="mx-auto max-w-[1160px] px-3 sm:px-6 py-5 sm:py-7 space-y-5 pb-24">
      <ReadingGlassPanel className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
              <ClipboardCheck className="w-4 h-4 shrink-0" />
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
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border font-mono text-sm font-bold tabular-nums"
                style={{
                  backgroundColor: remainingMs < 600_000 && attempt.phase === 'writing' ? 'var(--error-bg)' : 'var(--bg-surface)',
                  borderColor: remainingMs < 600_000 && attempt.phase === 'writing' ? 'var(--error-border)' : 'var(--border-subtle)',
                  color: remainingMs < 600_000 && attempt.phase === 'writing' ? 'var(--error-text)' : 'var(--text-primary)',
                }}
              >
                <Clock className="w-4 h-4" />
                <span>{formatMmSs(remainingMs)}</span>
              </div>
            )}

            {attempt && (
              <button
                type="button"
                onClick={requestRedraw}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
              >
                <Dices className="w-4 h-4" />
                <span>Bốc đề mới</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          <span className="text-xs font-semibold mr-1" style={{ color: 'var(--text-muted)' }}>
            Chế độ:
          </span>
          {(
            [
              {
                mode: 'exam' as const,
                label: 'Thi thử',
                desc: 'Ẩn từ khóa & barem đến khi nộp bài',
              },
              {
                mode: 'guided' as const,
                label: 'Luyện đề có gợi ý',
                desc: 'Mở danh sách từ khóa trong lúc viết',
              },
            ] as const
          ).map((item) => {
            const active = (attempt?.phase === 'writing' ? attempt.mode : selectedMode) === item.mode;
            return (
              <button
                key={item.mode}
                type="button"
                aria-pressed={active}
                onClick={() => requestModeChange(item.mode)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent-border)' : 'var(--border-subtle)',
                  color: active ? 'var(--accent-primary)' : 'var(--text-primary)',
                }}
                title={item.desc}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {pendingDiscard && (
          <div
            className="rounded-xl p-3.5 border flex flex-wrap items-center justify-between gap-2 text-xs"
            style={{
              backgroundColor: 'var(--coach-bg)',
              borderColor: 'var(--coach-border)',
              color: 'var(--coach-text)',
            }}
          >
            <div className="flex items-center gap-2 font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Xác nhận bỏ lượt hiện tại? Bài nháp và thời gian đang làm sẽ bị thay bằng lượt mới.</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPendingDiscard(null)}
                className="px-3 py-1 rounded-lg border font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={confirmDiscard}
                className="px-3 py-1 rounded-lg font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
              >
                Xác nhận
              </button>
            </div>
          </div>
        )}
      </ReadingGlassPanel>

      {!attempt ? (
        <IosGlassSurface className="p-6 text-center space-y-3">
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Chọn chế độ <strong>Thi thử</strong> hoặc <strong>Luyện đề có gợi ý</strong> ở trên, rồi bấm <strong>Bắt đầu làm đề</strong> để bốc ngẫu nhiên 2 câu trong 9 câu và bắt đầu đếm 60 phút.
          </p>
          <button
            type="button"
            onClick={() => startFreshAttempt(selectedMode)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
          >
            <Dices className="w-4 h-4" />
            <span>Bắt đầu làm đề</span>
          </button>
        </IosGlassSurface>
      ) : (
        <div className="space-y-5">
          {attempt.phase === 'closed' && !bothBlank && (
            <div
              className="rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                Bài viết và tiêu chí chấm sẽ được gửi tới Groq khi bạn bấm Chấm bằng Groq. Các câu bỏ trống nhận 0 điểm và không gọi API.
              </p>
              <button
                type="button"
                onClick={handleGradeAllWithGroq}
                disabled={isGrading || allNonBlankHaveFreshGrade}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer shrink-0 disabled:opacity-60"
                style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Chấm toàn bài bằng Groq</span>
              </button>
            </div>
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
                <ReadingGlassPanel className="p-4 sm:p-6 space-y-4">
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
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => gradeSingleQuestion(question, attempt)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer shrink-0 disabled:opacity-60"
                      style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isBusy ? 'Đang chấm...' : 'Chấm câu này bằng Groq'}</span>
                    </button>
                  )}
                </div>

                {isWriting && attempt.mode === 'guided' && (
                  <div
                    className="rounded-xl p-3 border space-y-2"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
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
                  </div>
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
                  <div
                    className="rounded-xl p-3 border text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    Câu này bị bỏ trống nên nhận 0.00 / 5.00 điểm (không gọi API chấm bài).
                  </div>
                )}

                {attempt.phase === 'closed' && errMsg && (
                  <div
                    role="status"
                    className="rounded-xl p-3 border text-xs flex flex-wrap items-center justify-between gap-2"
                    style={{
                      backgroundColor: 'var(--coach-bg)',
                      borderColor: 'var(--coach-border)',
                      color: 'var(--coach-text)',
                    }}
                  >
                    <span className="flex-1 min-w-0">{errMsg}</span>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => gradeSingleQuestion(question, attempt)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border font-bold cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--coach-border)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Thử lại</span>
                    </button>
                  </div>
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
                </ReadingGlassPanel>
              </div>
            );
          })}

          <IosGlassSurface className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {attempt.phase === 'writing' ? (
              <>
                <div className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Nháp của bạn được tự động giữ trên thiết bị. Khi bấm <strong>Nộp bài</strong> hoặc hết 60 phút, hệ thống chốt nháp để bắt đầu chấm theo barem.
                </div>
                <button
                  type="button"
                  onClick={handleCloseAttempt}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer shrink-0"
                  style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Nộp bài</span>
                </button>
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
                <button
                  type="button"
                  onClick={() => startFreshAttempt(selectedMode)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer shrink-0"
                  style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Bắt đầu lượt mới</span>
                </button>
              </>
            ) : (
              <>
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 mt-0.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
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
                  <button
                    type="button"
                    disabled={!allNonBlankHaveFreshGrade || attempt.phase === 'saved' || isGrading}
                    onClick={handleSaveToDashboard}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
                    style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {attempt.phase === 'saved'
                        ? 'Đã lưu kết quả vào Dashboard'
                        : 'Lưu kết quả'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => startFreshAttempt(selectedMode)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Bắt đầu lượt mới</span>
                  </button>
                </div>
              </>
            )}
          </IosGlassSurface>
        </div>
      )}
    </div>
  );
};
