import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircledIcon,
  ClipboardIcon,
  ClockIcon,
  CrossCircledIcon,
  EyeClosedIcon,
  EyeOpenIcon,
  FileTextIcon,
  MagicWandIcon,
  PauseIcon,
  PlayIcon,
  ResetIcon,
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
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/ui/liqui/collapsible';
import { Radio, RadioGroup, RadioLabel } from '@/components/ui/liqui/radio-group';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/liqui/select';
import { ToastProvider, Toaster, useToast } from '@/components/ui/liqui/toast';
import { Toolbar, ToolbarButton, ToolbarGroup } from '@/components/ui/liqui/toolbar';
import { RichText } from '../../components/common/RichText';
import { useHub } from '../store/hubStore';
import { CourseManifest, ExamPaperSpec, hasEssayExam } from '../types';
import { EssayExamArena } from './EssayExamArena';

export interface ExamArenaPageProps {
  course: CourseManifest;
  onGoLearn: () => void;
}

export const ExamArenaPage: React.FC<ExamArenaPageProps> = ({ course, onGoLearn }) => {
  if (hasEssayExam(course) && course.essayStudy) {
    return <EssayExamArena courseId={course.id} study={course.essayStudy} />;
  }
  return (
    <ToastProvider>
      <StaticPaperExamArena course={course} onGoLearn={onGoLearn} />
      <Toaster />
    </ToastProvider>
  );
};

const StaticPaperExamArena: React.FC<ExamArenaPageProps> = ({ course, onGoLearn }) => {
  const { recordExamAttempt } = useHub();
  const toast = useToast();
  const papers: ExamPaperSpec[] = course.exams;

  const [selectedPaperId, setSelectedPaperId] = useState<string>(papers[0]?.id ?? '');
  const [pendingPaperId, setPendingPaperId] = useState<string | null>(null);
  const paperSelectTriggerRef = useRef<React.ComponentRef<typeof SelectTrigger> | null>(null);

  const activePaper = useMemo(
    () => papers.find((p) => p.id === selectedPaperId) ?? papers[0] ?? null,
    [papers, selectedPaperId],
  );

  const [secondsLeft, setSecondsLeft] = useState<number>(
    (activePaper?.durationMinutes ?? 90) * 60,
  );
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [mcqSubmitted, setMcqSubmitted] = useState<boolean>(false);
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [writtenDrafts, setWrittenDrafts] = useState<Record<string, string>>({});
  const [earnedSubpartIds, setEarnedSubpartIds] = useState<Record<string, boolean>>({});
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  const resetExamSession = (paper: ExamPaperSpec) => {
    setSecondsLeft(paper.durationMinutes * 60);
    setTimerRunning(false);
    setMcqAnswers({});
    setMcqSubmitted(false);
    setRevealedSolutions({});
    setWrittenDrafts({});
    setEarnedSubpartIds({});
    setSavedNotice(false);
  };

  useEffect(() => {
    setSelectedPaperId(papers[0]?.id ?? '');
    setPendingPaperId(null);
  }, [course.id, papers]);

  useEffect(() => {
    if (!activePaper) return;
    resetExamSession(activePaper);
  }, [activePaper?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  if (!activePaper) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Surface className="p-8 text-center space-y-3">
          <ClipboardIcon
            className="w-8 h-8 mx-auto"
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden
          />
          <h1 className="text-xl font-bold">Môn học {course.code} chưa có đề thi mẫu</h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Bạn có thể bổ sung mảng `exams` trong manifest của môn học này hoặc quay lại học phần `IS2099` để luyện bộ Đề thi thử Cuối kỳ đầy đủ.
          </p>
          <Button variant="accent" size="md" onClick={onGoLearn} className="min-h-[44px] cursor-pointer">
            Chuyển sang Bài học
          </Button>
        </Surface>
      </div>
    );
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const hasElapsedTime = secondsLeft < activePaper.durationMinutes * 60;
  const hasMcqAnswers = Object.keys(mcqAnswers).length > 0;
  const hasWrittenDrafts = Object.values(writtenDrafts).some((v) => v.trim().length > 0);
  const hasEarnedSubparts = Object.values(earnedSubpartIds).some(Boolean);
  const hasSessionProgress =
    !savedNotice &&
    (timerRunning || hasElapsedTime || hasMcqAnswers || hasWrittenDrafts || hasEarnedSubparts);

  const requestPaperSwitch = (nextPaperId: string) => {
    if (!nextPaperId || nextPaperId === activePaper.id) return;
    if (hasSessionProgress) {
      setPendingPaperId(nextPaperId);
      return;
    }
    setSelectedPaperId(nextPaperId);
  };

  const confirmPaperSwitch = () => {
    if (!pendingPaperId) return;
    const nextId = pendingPaperId;
    setPendingPaperId(null);
    setSelectedPaperId(nextId);
  };

  const pendingPaper = pendingPaperId
    ? papers.find((p) => p.id === pendingPaperId) ?? null
    : null;

  const mcqTotal = activePaper.mcqQuestions.reduce((acc, q) => acc + q.points, 0);
  const mcqScore = activePaper.mcqQuestions.reduce(
    (acc, q) => acc + (mcqAnswers[q.id] === q.correctOptionId ? q.points : 0),
    0,
  );

  const writtenTotal = activePaper.writtenProblems.reduce((acc, p) => acc + p.totalPoints, 0);
  const selfWrittenPoints = activePaper.writtenProblems.reduce(
    (acc, p) =>
      acc +
      p.subparts.reduce(
        (subAcc, sp) => subAcc + (earnedSubpartIds[sp.id] ? sp.points : 0),
        0,
      ),
    0,
  );

  const handleSaveExamResult = () => {
    if (savedNotice) return;
    setMcqSubmitted(true);
    setTimerRunning(false);
    recordExamAttempt({
      courseId: course.id,
      paperId: activePaper.id,
      mcqScore,
      mcqTotal,
      selfWrittenPoints,
      writtenTotal,
    });
    setSavedNotice(true);
    toast.add({
      title: 'Đã lưu kết quả vào Dashboard',
      description: `${activePaper.code} · ${(mcqScore + selfWrittenPoints).toFixed(2)}/${(mcqTotal + writtenTotal).toFixed(2)} điểm`,
    });
  };

  return (
    <div
      className="w-full min-w-0 mx-auto max-w-5xl px-3 sm:px-6 py-6 sm:py-8 space-y-6 pb-20"
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      {/* Exam Header + Paper Switcher + Timer */}
      <Surface className="p-5 sm:p-6 space-y-4 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="inline-flex items-center gap-2">
              <span
                className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-primary)',
                  border: '1px solid var(--accent-border)',
                }}
              >
                PHÒNG LUYỆN ĐỀ · BETA
              </span>
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {course.code}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              {activePaper.title}
            </h1>
            <p className="text-xs sm:text-sm max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              {activePaper.description}
            </p>
          </div>

          {/* Countdown Timer Control */}
          <div
            className="rounded-2xl p-2.5 border flex items-center gap-3 shrink-0"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <ClockIcon className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden />
            <span
              data-testid="static-exam-timer"
              className="text-lg font-bold tabular-nums"
            >
              {mm}:{ss}
            </span>
            <Toolbar
              aria-label="Điều khiển đồng hồ thi"
              glass={{ radius: 12, blur: 1, refraction: 40, bezel: 10 }}
            >
              <ToolbarGroup>
                <ToolbarButton
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="cursor-pointer min-h-[34px] px-2"
                  aria-label={timerRunning ? 'Tạm dừng đồng hồ' : 'Bắt đầu bấm giờ'}
                >
                  {timerRunning ? <PauseIcon className="w-3.5 h-3.5" aria-hidden /> : <PlayIcon className="w-3.5 h-3.5" aria-hidden />}
                </ToolbarButton>
                <ToolbarButton
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(activePaper.durationMinutes * 60);
                  }}
                  className="cursor-pointer min-h-[34px] px-2"
                  aria-label="Đặt lại đồng hồ"
                >
                  <ResetIcon className="w-3.5 h-3.5" aria-hidden />
                </ToolbarButton>
              </ToolbarGroup>
            </Toolbar>
          </div>
        </div>

        {/* Paper Selector (Liqui Select) + Confirmation AlertDialog */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Đề thi hiện tại:
            </span>
            <Select
              value={activePaper.id}
              onValueChange={(nextId) => {
                if (typeof nextId === 'string') {
                  requestPaperSwitch(nextId);
                }
              }}
            >
              <SelectTrigger
                ref={paperSelectTriggerRef}
                aria-label="Chọn đề thi"
                data-testid="static-paper-select"
                glass={{ radius: 18, blur: 1, refraction: 44, bezel: 12 }}
                className="min-h-[44px] sm:min-h-[38px] min-w-[230px] max-w-full cursor-pointer"
              >
                <SelectValue>
                  <span className="font-mono font-semibold mr-1.5">{activePaper.code}</span>
                  <span>({activePaper.durationMinutes}p)</span>
                </SelectValue>
              </SelectTrigger>
              <SelectContent align="start" sideOffset={6} className="w-[min(380px,calc(100vw-24px))]">
                <SelectGroup>
                  <SelectGroupLabel>Bộ đề {course.shortTitle}</SelectGroupLabel>
                  {papers.map((paper) => (
                    <SelectItem
                      key={paper.id}
                      value={paper.id}
                      label={`${paper.code} (${paper.durationMinutes}p)`}
                      className="min-h-[42px] py-1.5 cursor-pointer"
                    >
                      <span className="flex flex-col min-w-0">
                        <span className="text-[13px] font-semibold truncate">
                          <span className="font-mono mr-1.5">{paper.code}</span>
                          <span>({paper.durationMinutes}p)</span>
                        </span>
                        <small className="text-[11px] opacity-75 truncate">{paper.title}</small>
                      </span>
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {activePaper.semesterLabel}
          </span>
        </div>

        <AlertDialog
          open={Boolean(pendingPaperId)}
          onOpenChange={(open) => {
            if (!open) setPendingPaperId(null);
          }}
        >
          <AlertDialogContent
            data-testid="paper-switch-confirm-dialog"
            finalFocus={() => {
              const trigger = paperSelectTriggerRef.current;
              return trigger && trigger.isConnected ? trigger : true;
            }}
          >
            <AlertDialogTitle>Đổi sang đề khác?</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn đang có dữ liệu làm bài hoặc đồng hồ đang chạy ở đề{' '}
              <strong>{activePaper.code}</strong>. Chuyển sang{' '}
              <strong>{pendingPaper?.code ?? 'đề mới'}</strong> sẽ đặt lại bài nháp, đáp án và đồng hồ hiện tại.
            </AlertDialogDescription>
            <AlertDialogActions>
              <AlertDialogClose nativeButton={false} render={<Button variant="glass">Hủy</Button>} />
              <Button variant="danger" onClick={confirmPaperSwitch}>
                Xác nhận đổi đề
              </Button>
            </AlertDialogActions>
          </AlertDialogContent>
        </AlertDialog>
      </Surface>

      {/* PART I: AUTO-GRADED LATEX MCQ */}
      {activePaper.mcqQuestions.length > 0 && (
        <Surface className="p-5 sm:p-6 space-y-5">
          <div
            className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-2">
              <ClipboardIcon className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} aria-hidden />
              <h2 className="text-base sm:text-lg font-bold">
                Phần I. Trắc nghiệm Chuyên sâu ({mcqTotal.toFixed(1)} điểm)
              </h2>
            </div>

            {mcqSubmitted && (
              <span
                className="font-mono text-xs font-bold px-3 py-1 rounded-full tabular-nums"
                style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success-text)' }}
              >
                Điểm Trắc nghiệm: {mcqScore.toFixed(1)} / {mcqTotal.toFixed(1)}
              </span>
            )}
          </div>

          <div className="space-y-4">
            {activePaper.mcqQuestions.map((q, qIdx) => {
              const chosen = mcqAnswers[q.id] ?? '';
              const isCorrect = chosen === q.correctOptionId;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl p-4 border space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                      Câu {qIdx + 1} · {q.points} điểm
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full font-medium"
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-muted)' }}
                    >
                      {q.topicTag}
                    </span>
                  </div>

                  <div className="text-sm font-semibold">
                    <RichText content={q.prompt} />
                  </div>

                  <RadioGroup
                    value={chosen}
                    disabled={mcqSubmitted}
                    aria-label={`Đáp án Câu ${qIdx + 1}`}
                    onValueChange={(nextVal) => {
                      if (!mcqSubmitted && typeof nextVal === 'string') {
                        setMcqAnswers((prev) => ({ ...prev, [q.id]: nextVal }));
                      }
                    }}
                    className="gap-2"
                  >
                    {q.options.map((opt, optIdx) => {
                      const selected = chosen === opt.id;
                      const optIsRight = opt.id === q.correctOptionId;
                      const radioId = `${q.id}-${opt.id}`;

                      let bg = 'var(--bg-canvas)';
                      let border = 'var(--border-subtle)';
                      if (mcqSubmitted && optIsRight) {
                        bg = 'var(--success-bg)';
                        border = 'var(--success-border)';
                      } else if (mcqSubmitted && selected && !optIsRight) {
                        bg = 'var(--error-bg)';
                        border = 'var(--error-border)';
                      } else if (selected) {
                        bg = 'var(--accent-soft)';
                        border = 'var(--accent-border)';
                      }

                      return (
                        <RadioLabel
                          key={opt.id}
                          htmlFor={radioId}
                          className="w-full px-3.5 py-2.5 rounded-xl border flex items-start gap-2.5 transition-colors cursor-pointer"
                          style={{ backgroundColor: bg, borderColor: border }}
                        >
                          <Radio id={radioId} value={opt.id} className="mt-0.5" />
                          <span
                            className="font-mono text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                            style={{
                              backgroundColor: selected
                                ? 'var(--accent-primary)'
                                : 'var(--bg-subtle)',
                              color: selected ? '#FFFFFF' : 'var(--text-secondary)',
                            }}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <div className="flex-1 min-w-0 text-sm font-normal">
                            <RichText content={opt.label} />
                          </div>
                          {mcqSubmitted && optIsRight && (
                            <CheckCircledIcon className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--success-text)' }} aria-hidden />
                          )}
                          {mcqSubmitted && selected && !optIsRight && (
                            <CrossCircledIcon className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--error-text)' }} aria-hidden />
                          )}
                        </RadioLabel>
                      );
                    })}
                  </RadioGroup>

                  {mcqSubmitted && (
                    <div
                      className="p-3 rounded-xl text-xs sm:text-sm border"
                      style={{
                        backgroundColor: isCorrect ? 'var(--success-bg)' : 'var(--info-bg)',
                        borderColor: isCorrect ? 'var(--success-border)' : 'var(--info-border)',
                        color: isCorrect ? 'var(--success-text)' : 'var(--info-text)',
                      }}
                    >
                      <RichText
                        content={
                          q.options.find((o) => o.id === q.correctOptionId)?.explanation ?? ''
                        }
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Surface>
      )}

      {/* PART II: LATEX WRITTEN EXAM SHEET + STEP-BY-STEP SOLUTIONS */}
      <Surface className="p-5 sm:p-6 space-y-5">
        <div
          className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            <FileTextIcon className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} aria-hidden />
            <h2 className="text-base sm:text-lg font-bold">
              {activePaper.mcqQuestions.length > 0
                ? `Phần II. Tự luận Tổng hợp Chuẩn Đề In LaTeX (${writtenTotal.toFixed(1)} điểm)`
                : `Đề thi Tự luận Chuẩn Đề In (${writtenTotal.toFixed(1)} điểm)`}
            </h2>
          </div>

          <span
            className="font-mono text-xs font-bold px-3 py-1 rounded-full tabular-nums"
            style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
          >
            Tự chấm Tự luận: {selfWrittenPoints.toFixed(2)} / {writtenTotal.toFixed(2)}
          </span>
        </div>

        <div className="space-y-5">
          {activePaper.writtenProblems.map((prob) => (
            <section
              key={prob.id}
              className="rounded-2xl p-4 sm:p-5 border space-y-4"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold">
                  {prob.title}{' '}
                  <span className="font-mono text-xs ml-1 tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                    ({prob.totalPoints} điểm)
                  </span>
                </h3>
                <span
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-muted)' }}
                >
                  {prob.topicTag}
                </span>
              </div>

              <Surface tone="default" className="p-3.5 rounded-xl text-sm">
                <RichText content={prob.contextMarkdownLatex} />
              </Surface>

              <div className="space-y-4">
                {prob.subparts.map((sp) => {
                  const shown = Boolean(revealedSolutions[sp.id]);
                  const earned = Boolean(earnedSubpartIds[sp.id]);
                  return (
                    <div
                      key={sp.id}
                      className="rounded-xl p-3.5 border space-y-3"
                      style={{
                        backgroundColor: 'var(--bg-surface-solid)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <Collapsible
                        open={shown}
                        onOpenChange={(nextOpen) =>
                          setRevealedSolutions((prev) => ({ ...prev, [sp.id]: nextOpen }))
                        }
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
                          <div className="text-sm font-semibold w-full sm:flex-1 min-w-0">
                            <span className="font-mono font-bold mr-1.5 tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                              {sp.label} ({sp.points}đ):
                            </span>
                            <RichText content={sp.prompt} />
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
                            <CollapsibleTrigger
                              glass={{ radius: 10, blur: 1, refraction: 40, bezel: 10 }}
                              className="!w-auto text-xs font-semibold cursor-pointer"
                            >
                              <span className="inline-flex items-center gap-1">
                                {shown ? (
                                  <EyeClosedIcon className="w-3.5 h-3.5" aria-hidden />
                                ) : (
                                  <EyeOpenIcon className="w-3.5 h-3.5" aria-hidden />
                                )}
                                <span>{shown ? 'Ẩn lời giải' : 'Xem lời giải LaTeX'}</span>
                              </span>
                            </CollapsibleTrigger>

                            <Button
                              type="button"
                              variant={earned ? 'accent' : 'glass'}
                              size="sm"
                              glass={{ radius: 10 }}
                              disabled={savedNotice}
                              aria-pressed={earned}
                              onClick={() => {
                                if (savedNotice) return;
                                setEarnedSubpartIds((prev) => ({
                                  ...prev,
                                  [sp.id]: !prev[sp.id],
                                }));
                              }}
                              className="text-xs font-semibold cursor-pointer"
                            >
                              <CheckCircledIcon className="w-3.5 h-3.5" aria-hidden />
                              <span>{earned ? `Đã cộng +${sp.points}đ` : `Tự chấm +${sp.points}đ`}</span>
                            </Button>
                          </div>
                        </div>

                        <textarea
                          rows={2}
                          readOnly={savedNotice}
                          value={writtenDrafts[sp.id] ?? ''}
                          onChange={(e) => {
                            if (savedNotice) return;
                            setWrittenDrafts((prev) => ({ ...prev, [sp.id]: e.target.value }));
                          }}
                          placeholder="Nháp lời giải hoặc ghi chú câu trả lời của bạn tại đây..."
                          className="w-full mt-3 rounded-xl p-2.5 font-mono text-xs border resize-y"
                          style={{
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }}
                        />

                        <CollapsiblePanel>
                          <div
                            className="p-3.5 rounded-xl border space-y-2"
                            style={{
                              backgroundColor: 'var(--success-bg)',
                              borderColor: 'var(--success-border)',
                            }}
                          >
                            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--success-text)' }}>
                              Đáp án chi tiết theo thang điểm UET:
                            </div>
                            <RichText content={sp.solutionMarkdownLatex} />
                            <div className="text-xs pt-1 border-t" style={{ borderColor: 'var(--success-border)', color: 'var(--success-text)' }}>
                              <RichText content={`**Biểu điểm chấm:** ${sp.gradingNotes}`} />
                            </div>
                          </div>
                        </CollapsiblePanel>
                      </Collapsible>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </Surface>

      {/* Final Submit & Save Attempt to Dashboard */}
      <Surface className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <StarFilledIcon className="w-5 h-5 mt-0.5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden />
          <div>
            <div className="text-sm font-bold tabular-nums">
              Tổng điểm hiện tại: {(mcqScore + selfWrittenPoints).toFixed(2)} /{' '}
              {(mcqTotal + writtenTotal).toFixed(2)} điểm
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {mcqTotal > 0
                ? 'Nộp bài sẽ chấm toàn bộ Phần I Trắc nghiệm, cộng 1 điểm Study Streak hôm nay và lưu kết quả vào Dashboard.'
                : 'Nộp bài sẽ lưu điểm tự chấm phần tự luận vào Dashboard và cộng 1 điểm Study Streak hôm nay.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="accent"
            size="md"
            disabled={savedNotice}
            onClick={handleSaveExamResult}
            className="min-h-[44px] text-sm font-semibold cursor-pointer shrink-0"
          >
            <MagicWandIcon className="w-4 h-4" aria-hidden />
            <span>{savedNotice ? 'Đã lưu điểm vào Dashboard' : 'Nộp bài & Lưu kết quả'}</span>
          </Button>

          {savedNotice && (
            <Button
              type="button"
              variant="glass"
              size="md"
              onClick={() => resetExamSession(activePaper)}
              className="min-h-[44px] text-sm font-semibold cursor-pointer shrink-0"
            >
              <ResetIcon className="w-4 h-4" aria-hidden />
              <span>Bắt đầu lượt thi mới</span>
            </Button>
          )}
        </div>
      </Surface>
    </div>
  );
};
