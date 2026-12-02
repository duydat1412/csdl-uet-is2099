import React, { useMemo, useState } from 'react';
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircledIcon,
  ClipboardIcon,
  LightningBoltIcon,
  ReaderIcon,
  ResetIcon,
  StarIcon,
  TargetIcon,
} from '@radix-ui/react-icons';
import { Surface } from '@/components/common/Surface';
import { DotPattern } from '@/components/ui/glin/dot-pattern';
import {
  AlertDialog,
  AlertDialogActions,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/liqui/alert-dialog';
import { Button } from '@/components/ui/liqui/button';
import { Progress, ProgressTrack } from '@/components/ui/liqui/progress';
import { Toggle } from '@/components/ui/liqui/toggle';
import { ToggleGroup } from '@/components/ui/liqui/toggle-group';
import { formatEssayExamScore } from '../../domain/essay/examAttempt';
import { useProgress } from '../../store/progressStore';
import {
  buildHeatmapDays,
  getLocalIsoDate,
  useHub,
} from '../store/hubStore';
import { CourseManifest, hasEssayExam } from '../types';
import { CourseProgressTabs } from './CourseProgressTabs';

export interface DashboardPageProps {
  courses: CourseManifest[];
  activeCourse: CourseManifest;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  courses,
  activeCourse,
}) => {
  const { state: hubState, navigate, setDailyGoalTarget, resetHubStats } =
    useHub();
  const { state: progressState, selectLesson, isLessonCompleted, isStepCompleted } = useProgress();
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  const todayIso = getLocalIsoDate();
  const todayCount = hubState.dailyActivityByDate[todayIso] ?? 0;
  const goalPct = Math.min(
    100,
    Math.round((todayCount / Math.max(1, hubState.dailyGoalTarget)) * 100),
  );

  const heatmapDays = useMemo(
    () => buildHeatmapDays(hubState.dailyActivityByDate, 56),
    [hubState.dailyActivityByDate],
  );

  const totalActions56d = heatmapDays.reduce((acc, d) => acc + d.count, 0);
  const activeDays56d = heatmapDays.filter((d) => d.count > 0).length;

  const courseLessons = activeCourse.modules.flatMap((m) => m.lessons);
  const completedLessonsCount = courseLessons.filter((l) =>
    isLessonCompleted(l.id),
  ).length;
  const overallCoursePct =
    courseLessons.length > 0
      ? Math.round((completedLessonsCount / courseLessons.length) * 100)
      : 0;

  const currentLessonObj =
    courseLessons.find((l) => l.id === progressState.currentLessonId) ??
    courseLessons[0] ??
    null;

  const nextSpotlightLesson =
    (currentLessonObj && !isLessonCompleted(currentLessonObj.id)
      ? currentLessonObj
      : courseLessons.find((l) => !isLessonCompleted(l.id))) ??
    currentLessonObj;

  return (
    <div
      className="w-full min-w-0 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 pb-20"
      style={{ '--font-mono': 'var(--font-sans)', fontVariantNumeric: 'tabular-nums' } as React.CSSProperties}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            Trung tâm Thống kê Cá nhân · Study Dashboard
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
            Nhịp độ Học tập &amp; Độ vững Kiến thức
          </h1>
        </div>

        <AlertDialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
          <AlertDialogTrigger
            render={
              <Button variant="glass" size="sm" glass={{ radius: 14 }} className="cursor-pointer min-h-[40px]" />
            }
            nativeButton={false}
          >
            <ResetIcon className="w-3.5 h-3.5" aria-hidden />
            <span>Đặt lại Streak</span>
          </AlertDialogTrigger>

          <AlertDialogContent data-testid="reset-streak-dialog">
            <AlertDialogTitle>Đặt lại Study Streak?</AlertDialogTitle>
            <AlertDialogDescription>
              Thao tác này sẽ đưa chuỗi ngày học, tổng bước 56 ngày và lịch nhiệt hoạt động về 0. Lịch sử bài học đã hoàn thành vẫn được giữ.
            </AlertDialogDescription>
            <AlertDialogActions>
              <AlertDialogClose nativeButton={false} render={<Button variant="glass">Hủy</Button>} />
              <Button
                variant="danger"
                onClick={() => {
                  resetHubStats();
                  setResetDialogOpen(false);
                }}
              >
                Xác nhận đặt lại
              </Button>
            </AlertDialogActions>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Single-Next-Action Spotlight Hero with static GlinUI DotPattern backdrop & progress orbit */}
      {nextSpotlightLesson && (
        <Surface
          data-testid="dashboard-hero-spotlight"
          className="relative overflow-hidden p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <DotPattern
            data-testid="dashboard-hero-dotpattern"
            gap={20}
            dotOpacity={0.22}
          />
          <div className="relative z-10 space-y-3 min-w-0 flex-1">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                Hành động duy nhất tiếp theo · ~{nextSpotlightLesson.estimatedMinutes} phút
              </div>
              <div className="text-base sm:text-lg font-bold leading-snug truncate">
                <span className="mr-1.5 font-bold" style={{ color: 'var(--accent-primary)' }}>
                  {nextSpotlightLesson.orderLabel}
                </span>
                {nextSpotlightLesson.title}
              </div>
              <p className="text-xs sm:text-sm truncate" style={{ color: 'var(--text-secondary)' }}>
                {activeCourse.code} · {nextSpotlightLesson.slideRange}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="accent"
                size="md"
                glass={{ radius: 14 }}
                onClick={() => {
                  selectLesson(nextSpotlightLesson.id);
                  navigate('learn');
                }}
                className="min-h-[44px] cursor-pointer"
              >
                <span>Vào học ngay bước tiếp theo</span>
                <ArrowRightIcon className="w-4 h-4" aria-hidden />
              </Button>
              {(activeCourse.exams.length > 0 || hasEssayExam(activeCourse)) && (
                <Button
                  variant="glass"
                  size="md"
                  glass={{ radius: 14 }}
                  onClick={() => navigate('exams')}
                  className="min-h-[44px] cursor-pointer"
                >
                  <ClipboardIcon className="w-4 h-4" aria-hidden />
                  <span>
                    {hasEssayExam(activeCourse)
                      ? `Luyện đề ${activeCourse.essayStudy!.exam.durationMinutes}p`
                      : 'Thi thử 90p'}
                  </span>
                </Button>
              )}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-center shrink-0">
            <div
              data-testid="dashboard-hero-orbit"
              className="lq-dash-hero__orbit"
              style={{ '--course-progress': `${overallCoursePct}%` } as React.CSSProperties}
            >
              <span aria-hidden="true" className="lq-dash-hero__orbit-dot" />
              <div className="lq-dash-hero__orbit-label">
                <strong>
                  {overallCoursePct}
                  <span>%</span>
                </strong>
                <span>
                  {completedLessonsCount}/{courseLessons.length} bài đã học
                </span>
              </div>
            </div>
          </div>
        </Surface>
      )}

      {/* Top 3 KPI Flat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Study Streak Card */}
        <Surface className="p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Study Streak Toàn Hub
            </span>
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: 'var(--warning-bg)', color: 'var(--warning-text)' }}
            >
              <LightningBoltIcon className="w-4 h-4" aria-hidden />
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tabular-nums">
              {hubState.streak.currentStreak}
            </span>
            <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
              ngày liên tiếp
            </span>
          </div>

          <div className="text-xs flex items-center justify-between pt-2 border-t" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
            <span>Kỷ lục cao nhất: {hubState.streak.longestStreak} ngày</span>
            <span>{activeDays56d} ngày có học (8 tuần)</span>
          </div>
        </Surface>

        {/* 2. Daily Goal Progress */}
        <Surface className="p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Mục tiêu Hôm nay ({todayCount}/{hubState.dailyGoalTarget} bước)
            </span>
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
            >
              <TargetIcon className="w-4 h-4" aria-hidden />
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-bold tabular-nums">{goalPct}%</span>
              <span className="text-xs" style={{ color: goalPct >= 100 ? 'var(--success-text)' : 'var(--text-muted)' }}>
                {goalPct >= 100 ? 'Đã đạt mục tiêu ngày!' : 'Hoàn thành thêm bước để giữ nhịp'}
              </span>
            </div>
            <Progress value={goalPct} max={100} aria-label="Tiến độ mục tiêu học hôm nay">
              <ProgressTrack />
            </Progress>
          </div>

          <div className="flex items-center justify-between text-xs pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <span style={{ color: 'var(--text-muted)' }}>Đặt mục tiêu/ngày:</span>
            <ToggleGroup
              aria-label="Mục tiêu bước học mỗi ngày"
              value={[String(hubState.dailyGoalTarget)]}
              onValueChange={(values) => {
                const next = values[0];
                if (next) setDailyGoalTarget(Number(next));
              }}
              glass={{ radius: 14, blur: 1, refraction: 36, bezel: 10 }}
            >
              {[3, 5, 10].map((target) => (
                <Toggle
                  key={target}
                  value={String(target)}
                  aria-label={`Mục tiêu ${target} bước mỗi ngày`}
                  className="px-2.5 py-1 text-xs font-semibold tabular-nums cursor-pointer"
                >
                  {target}
                </Toggle>
              ))}
            </ToggleGroup>
          </div>
        </Surface>

        {/* 3. Continue Learning Shortcut */}
        <Surface className="p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Tiếp tục Bài đang học
            </span>
            <span
              className="text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
            >
              {activeCourse.code}
            </span>
          </div>

          <div>
            {currentLessonObj ? (
              <>
                <div className="text-sm font-bold leading-snug">
                  <span className="mr-1.5 font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {currentLessonObj.orderLabel}
                  </span>
                  {currentLessonObj.title}
                </div>
                <p className="text-xs mt-1 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                  {currentLessonObj.slideRange} · Hoàn thành {completedLessonsCount}/{courseLessons.length} bài ({overallCoursePct}%)
                </p>
              </>
            ) : (
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                Môn học mẫu chưa có bài học chi tiết.
              </p>
            )}
          </div>

          <Button
            variant="accent"
            size="sm"
            glass={{ radius: 12 }}
            onClick={() => navigate(currentLessonObj ? 'learn' : 'home')}
            className="w-full min-h-[40px] cursor-pointer"
          >
            <ReaderIcon className="w-3.5 h-3.5" aria-hidden />
            <span>{currentLessonObj ? 'Học tiếp ngay' : 'Xem kho môn học'}</span>
            <ArrowRightIcon className="w-3.5 h-3.5" aria-hidden />
          </Button>
        </Surface>
      </div>

      {/* 56-Day Study Activity Heatmap */}
      <Surface data-testid="dashboard-heatmap-card" className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} aria-hidden />
            <h2 className="text-sm sm:text-base font-bold">
              Lịch nhiệt Hoạt động 8 Tuần Gần nhất (56 ngày)
            </h2>
          </div>
          <span className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
            Tổng cộng {totalActions56d} bước học &amp; bài thi
          </span>
        </div>

        <div className="grid grid-cols-14 sm:grid-cols-28 gap-1.5">
          {heatmapDays.map((day) => {
            const level =
              day.count === 0 ? 0 : day.count <= 2 ? 1 : day.count <= 5 ? 2 : 3;
            const bgByLevel = [
              'var(--bg-subtle)',
              'rgba(0, 122, 255, 0.25)',
              'rgba(0, 122, 255, 0.58)',
              'var(--accent-primary)',
            ];
            return (
              <div
                key={day.dateIso}
                title={`${day.dateIso}: ${day.count} hoạt động`}
                className="aspect-square rounded-md border transition-transform hover:scale-110"
                style={{
                  backgroundColor: bgByLevel[level],
                  borderColor:
                    day.dateIso === todayIso
                      ? 'var(--accent-primary)'
                      : 'var(--border-subtle)',
                }}
              />
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          <span>Ít</span>
          {[0, 1, 2, 3].map((lv) => (
            <span
              key={lv}
              className="w-3 h-3 rounded-sm border inline-block"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: [
                  'var(--bg-subtle)',
                  'rgba(0, 122, 255, 0.25)',
                  'rgba(0, 122, 255, 0.58)',
                  'var(--accent-primary)',
                ][lv],
              }}
            />
          ))}
          <span>Nhiều</span>
        </div>
      </Surface>

      {/* Course Chapter Mastery (Local CourseProgressTabs) + Exam History Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <Surface className="lg:col-span-7 p-5 sm:p-6 min-w-0">
          <CourseProgressTabs
            courses={courses}
            currentCourseId={activeCourse.id}
            renderProgress={(course) => (
              <div className="space-y-3">
                {course.modules.map((mod) => {
                  const modSteps = mod.lessons.flatMap((l) => l.steps);
                  const doneSteps = modSteps.filter((s) => isStepCompleted(s.id)).length;
                  const pct =
                    modSteps.length > 0 ? Math.round((doneSteps / modSteps.length) * 100) : 0;

                  return (
                    <div key={mod.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm gap-2">
                        <span className="font-semibold min-w-0 truncate">
                          <span className="mr-1.5 font-bold" style={{ color: 'var(--accent-primary)' }}>
                            Chặng {mod.order}
                          </span>
                          {mod.title}
                        </span>
                        <span className="text-xs font-bold shrink-0 tabular-nums">
                          {doneSteps}/{modSteps.length} bước ({pct}%)
                        </span>
                      </div>
                      <Progress
                        value={pct}
                        max={100}
                        aria-label={`Tiến độ Chặng ${mod.order} ${mod.title}`}
                      >
                        <ProgressTrack />
                      </Progress>
                    </div>
                  );
                })}
              </div>
            )}
          />
        </Surface>

        {/* Exam Arena History */}
        <Surface data-testid="dashboard-history-card" className="lg:col-span-5 p-5 sm:p-6 space-y-4 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm sm:text-base font-bold flex items-center gap-2">
              <StarIcon className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} aria-hidden />
              <span>Lịch sử Luyện đề (Exam Arena)</span>
            </h2>
            <button
              type="button"
              onClick={() => navigate('exams')}
              className="text-xs font-semibold underline cursor-pointer bg-transparent border-0 p-0"
              style={{ color: 'var(--accent-primary)' }}
            >
              Thi thử ngay →
            </button>
          </div>

          {hubState.examAttempts.length === 0 ? (
            <div
              className="rounded-2xl p-5 border text-center space-y-2"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            >
              <ClipboardIcon className="w-6 h-6 mx-auto opacity-55" aria-hidden />
              <div className="text-xs sm:text-sm font-semibold">
                Bạn chưa lưu lượt làm đề nào
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Vào phân khu <strong>Luyện đề</strong>, làm phần Trắc nghiệm / Tự chấm Tự luận rồi nhấn <em>Nộp bài &amp; Lưu kết quả</em>.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {hubState.examAttempts.slice(0, 6).map((attempt) => {
                const totalEarned = attempt.mcqScore + attempt.selfWrittenPoints;
                const totalMax = attempt.mcqTotal + attempt.writtenTotal;
                const isEssayHistory = typeof attempt.totalUnits === 'number' || Boolean(attempt.mode);
                const formattedWritten =
                  typeof attempt.totalUnits === 'number'
                    ? formatEssayExamScore(attempt.totalUnits)
                    : attempt.selfWrittenPoints;
                const sourceTag =
                  attempt.gradeSource === 'groq'
                    ? 'Groq'
                    : attempt.gradeSource === 'mixed'
                      ? 'Kết hợp'
                      : attempt.gradeSource === 'self'
                        ? 'Tự chấm'
                        : null;
                return (
                  <div
                    key={attempt.id}
                    className="p-3 rounded-xl border flex items-center justify-between gap-2 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="min-w-0">
                      <div className="font-bold flex flex-wrap items-center gap-1.5">
                        <CheckCircledIcon className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--success-text)' }} aria-hidden />
                        <span>{attempt.paperId}</span>
                        {attempt.mode === 'guided' && (
                          <span
                            className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full border"
                            style={{
                              backgroundColor: 'var(--coach-bg)',
                              borderColor: 'var(--coach-border)',
                              color: 'var(--coach-text)',
                            }}
                          >
                            Luyện có gợi ý
                          </span>
                        )}
                        {attempt.mode === 'exam' && (
                          <span
                            className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full border"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              borderColor: 'var(--accent-border)',
                              color: 'var(--accent-primary)',
                            }}
                          >
                            Thi thử
                          </span>
                        )}
                        {sourceTag && (
                          <span
                            className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full border"
                            style={{
                              backgroundColor: 'var(--bg-surface-solid)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {sourceTag}
                          </span>
                        )}
                      </div>
                      <div style={{ color: 'var(--text-muted)' }}>
                        {attempt.mcqTotal > 0 ? (
                          <>
                            TN: {attempt.mcqScore}/{attempt.mcqTotal}đ · TL: {attempt.selfWrittenPoints}/
                            {attempt.writtenTotal}đ
                          </>
                        ) : (
                          <>
                            TL: {formattedWritten}/{attempt.writtenTotal}đ
                            {attempt.questionIds && attempt.questionIds.length > 0
                              ? ` · ${attempt.questionIds.map((id) => id.replace(/^.*-q0?/, 'C')).join('+')}`
                              : ''}
                          </>
                        )}
                      </div>
                    </div>
                    <span
                      className="font-bold px-2.5 py-1 rounded-lg shrink-0 tabular-nums"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {isEssayHistory && typeof attempt.totalUnits === 'number'
                        ? `${formatEssayExamScore(attempt.totalUnits)} / ${totalMax.toFixed(1)}`
                        : `${totalEarned.toFixed(1)} / ${totalMax.toFixed(1)}`}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </Surface>
      </div>
    </div>
  );
};
