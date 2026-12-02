import React, { useEffect, useState } from 'react';
import {
  CheckCircledIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DesktopIcon,
  LockClosedIcon,
  LockOpen1Icon,
  MoonIcon,
  PauseIcon,
  PlayIcon,
  ReaderIcon,
  ResetIcon,
  SunIcon,
  TimerIcon,
} from '@radix-ui/react-icons';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/liqui/select';
import { Switch, SwitchLabel } from '@/components/ui/liqui/switch';
import { Toggle } from '@/components/ui/liqui/toggle';
import { ToggleGroup } from '@/components/ui/liqui/toggle-group';
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator, ToolbarToggle } from '@/components/ui/liqui/toolbar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/liqui/tooltip';
import { LessonSpec, ModuleSpec } from '../../domain/types';
import { useHub } from '../../platform/store/hubStore';
import { ThemeMode, useProgress } from '../../store/progressStore';

export interface TopStudyBarProps {
  modules: ModuleSpec[];
  currentModule: ModuleSpec;
  currentLesson: LessonSpec;
  prevLesson: LessonSpec | null;
  nextLesson: LessonSpec | null;
  onOpenReference: () => void;
  onJumpToStep: (stepIndex: number) => void;
  embedded?: boolean;
  courseLabel?: string;
  referenceButtonRef?: React.RefObject<HTMLButtonElement | null>;
}

export const TopStudyBar: React.FC<TopStudyBarProps> = ({
  modules,
  currentModule,
  currentLesson,
  prevLesson,
  nextLesson,
  onOpenReference,
  onJumpToStep,
  embedded = false,
  courseLabel = 'UET · IS2099',
  referenceButtonRef,
}) => {
  const {
    state,
    selectLesson,
    getActiveStepIndex,
    getUnlockedStepIndex,
    isLessonCompleted,
    setTheme,
    toggleFreeNavigationMode,
    resetProgress,
  } = useProgress();

  const { state: hubState, toggleFocusMode } = useHub();
  const [sprintSeconds, setSprintSeconds] = useState(15 * 60);
  const [sprintRunning, setSprintRunning] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440,
  );

  useEffect(() => {
    const syncWidth = () => setViewportWidth(window.innerWidth);
    syncWidth();
    window.addEventListener('resize', syncWidth);
    return () => window.removeEventListener('resize', syncWidth);
  }, []);

  const showSmControls = viewportWidth >= 640;
  const showMdControls = viewportWidth >= 768;
  const showLgControls = viewportWidth >= 1024;

  useEffect(() => {
    if (!sprintRunning) return;
    const timer = window.setInterval(() => {
      setSprintSeconds((prev) => {
        if (prev <= 1) {
          setSprintRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sprintRunning]);

  const sprintMm = String(Math.floor(sprintSeconds / 60)).padStart(2, '0');
  const sprintSs = String(sprintSeconds % 60).padStart(2, '0');

  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = modules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => isLessonCompleted(l.id)).length,
    0,
  );

  const activeStepIdx = getActiveStepIndex(currentLesson.id);
  const unlockedIdx = state.freeNavigationMode
    ? currentLesson.steps.length - 1
    : getUnlockedStepIndex(currentLesson.id);

  const themeOptions: Array<{ mode: ThemeMode; label: string; Icon: React.FC<{ className?: string }> }> = [
    { mode: 'light', label: 'Giao diện Sáng', Icon: SunIcon },
    { mode: 'dark', label: 'Giao diện Tối', Icon: MoonIcon },
    { mode: 'system', label: 'Theo hệ thống', Icon: DesktopIcon },
  ];

  return (
    <TooltipProvider delay={300}>
      <div
        data-testid="top-study-bar"
        className={`${embedded ? 'relative z-30' : 'sticky top-0 z-40'} min-h-12 w-full select-none border-b px-2.5 sm:px-4 py-1.5 flex items-center justify-between gap-2`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Left: Course badge (standalone only) + Grouped Lesson Select */}
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {!embedded && (
            <span
              className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide uppercase shrink-0 tabular-nums"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent-primary)',
                border: '1px solid var(--accent-border)',
              }}
            >
              {courseLabel}
            </span>
          )}

          <Select
            value={currentLesson.id}
            onValueChange={(lessonId) => {
              if (typeof lessonId === 'string' && lessonId) {
                selectLesson(lessonId);
              }
            }}
          >
            <SelectTrigger
              data-testid="lesson-switcher-select"
              aria-label={`Chọn bài học · ${currentLesson.orderLabel} · ${currentLesson.title}`}
              glass={{ radius: 18, blur: 1, refraction: 46, bezel: 12 }}
              className="!min-w-0 w-auto max-w-full sm:max-w-[360px] md:max-w-[420px] min-h-[44px] sm:min-h-[36px] cursor-pointer"
            >
              <SelectValue className="flex items-center gap-1.5 min-w-0 text-xs sm:text-[13px] font-medium">
                <span
                  className="tabular-nums font-semibold shrink-0"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {currentLesson.orderLabel}
                </span>
                <span className="truncate">{currentLesson.title}</span>
              </SelectValue>
            </SelectTrigger>

            <SelectContent className="w-[min(calc(100vw-1.5rem),480px)] max-h-[75vh]">
              <div
                className="px-2.5 py-2 mb-1 border-b text-[11px] flex items-center justify-between gap-2"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
              >
                <span className="font-semibold uppercase tracking-wide tabular-nums">
                  {courseLabel} · {modules.length} chặng
                </span>
                <span className="tabular-nums font-medium">
                  {completedCount}/{totalLessons} bài xong
                </span>
              </div>

              {modules.map((mod) => (
                <SelectGroup key={mod.id}>
                  <SelectGroupLabel>
                    Chặng {mod.order}: {mod.title}
                  </SelectGroupLabel>
                  {mod.lessons.map((lesson) => {
                    const isDone = isLessonCompleted(lesson.id);
                    return (
                      <SelectItem
                        key={lesson.id}
                        value={lesson.id}
                        label={`${lesson.orderLabel} · ${lesson.title}`}
                      >
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          {isDone && (
                            <CheckCircledIcon
                              className="w-3.5 h-3.5 shrink-0"
                              style={{ color: 'var(--success-text)' }}
                              aria-hidden
                            />
                          )}
                          <span
                            className="tabular-nums font-semibold shrink-0"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            {lesson.orderLabel}
                          </span>{' '}
                          <span className="truncate">{lesson.title}</span>
                        </span>
                      </SelectItem>
                    );
                  })}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Center: Micro-step progress dots */}
        <nav
          aria-label="Tiến độ các bước trong bài học"
          className="hidden xl:flex items-center gap-1.5 px-2 shrink-0"
        >
          <span
            className="text-[11px] font-medium mr-1 tabular-nums"
            style={{ color: 'var(--text-muted)' }}
          >
            Chặng {currentModule.order} · Bước {Math.min(activeStepIdx + 1, currentLesson.steps.length)}/{currentLesson.steps.length}
          </span>
          {currentLesson.steps.map((step, idx) => {
            const isUnlocked = idx <= unlockedIdx;
            const isActive = idx === activeStepIdx;
            return (
              <button
                key={step.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => onJumpToStep(idx)}
                title={`${idx + 1}. ${step.phaseLabel}: ${step.title}`}
                aria-label={`Bước ${idx + 1}: ${step.title}`}
                aria-current={isActive ? 'step' : undefined}
                className="h-2 rounded-full transition-all cursor-pointer disabled:cursor-not-allowed"
                style={{
                  width: isActive ? '24px' : '10px',
                  backgroundColor: isActive
                    ? 'var(--accent-primary)'
                    : isUnlocked
                      ? 'var(--border-strong)'
                      : 'var(--border-subtle)',
                  opacity: isUnlocked ? 1 : 0.45,
                }}
              />
            );
          })}
        </nav>

        {/* Right: Single Liqui Toolbar (Prev/Next + Sprint + FreeMode + Reset + Reference) & Focus Switch */}
        <div className="flex items-center gap-2 shrink-0">
          <Toolbar
            aria-label="Công cụ học tập và Sổ tay"
            glass={{ radius: 20, blur: 1, refraction: 48, bezel: 12 }}
          >
            {showMdControls && (
              <>
                <ToolbarGroup>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <ToolbarButton
                          type="button"
                          disabled={!prevLesson}
                          onClick={() => prevLesson && selectLesson(prevLesson.id)}
                          aria-label="Bài học trước"
                          className="min-h-[32px] px-2 cursor-pointer"
                        >
                          <ChevronLeftIcon className="w-4 h-4" aria-hidden />
                        </ToolbarButton>
                      }
                    />
                    <TooltipContent>
                      {prevLesson ? `Bài trước: ${prevLesson.title}` : 'Đây là bài đầu tiên'}
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <ToolbarButton
                          type="button"
                          disabled={!nextLesson}
                          onClick={() => nextLesson && selectLesson(nextLesson.id)}
                          aria-label="Bài học tiếp theo"
                          className="min-h-[32px] px-2 cursor-pointer"
                        >
                          <ChevronRightIcon className="w-4 h-4" aria-hidden />
                        </ToolbarButton>
                      }
                    />
                    <TooltipContent>
                      {nextLesson ? `Bài tiếp: ${nextLesson.title}` : 'Đây là bài cuối cùng'}
                    </TooltipContent>
                  </Tooltip>
                </ToolbarGroup>

                <ToolbarSeparator orientation="vertical" />
              </>
            )}

            {/* Sprint 15:00 timer controls */}
            {showSmControls && (
              <>
                <ToolbarGroup
                  className="items-center gap-1 px-1.5"
                  aria-label="Sprint Tập trung 15 phút"
                >
                  <TimerIcon
                    className="w-4 h-4 shrink-0"
                    style={{ color: sprintRunning ? 'var(--accent-primary)' : 'var(--text-muted)' }}
                    aria-hidden
                  />
                  <span
                    className="text-xs font-semibold tabular-nums px-1"
                    style={{ color: sprintRunning ? 'var(--accent-primary)' : 'var(--text-primary)' }}
                  >
                    {sprintMm}:{sprintSs}
                  </span>
                  <ToolbarButton
                    type="button"
                    onClick={() => {
                      if (sprintSeconds === 0) setSprintSeconds(15 * 60);
                      setSprintRunning((r) => !r);
                    }}
                    aria-label={sprintRunning ? 'Tạm dừng Sprint 15 phút' : 'Bắt đầu Sprint 15 phút'}
                    className="min-h-[30px] px-1.5 cursor-pointer"
                  >
                    {sprintRunning ? <PauseIcon className="w-3.5 h-3.5" aria-hidden /> : <PlayIcon className="w-3.5 h-3.5" aria-hidden />}
                  </ToolbarButton>
                  <ToolbarButton
                    type="button"
                    onClick={() => {
                      setSprintRunning(false);
                      setSprintSeconds(15 * 60);
                    }}
                    aria-label="Đặt lại đồng hồ Sprint"
                    className="min-h-[30px] px-1.5 cursor-pointer"
                  >
                    <ResetIcon className="w-3.5 h-3.5" aria-hidden />
                  </ToolbarButton>
                </ToolbarGroup>

                <ToolbarSeparator orientation="vertical" />
              </>
            )}

            {showLgControls && (
              <>
                <ToolbarGroup>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <ToolbarToggle
                          pressed={state.freeNavigationMode}
                          onPressedChange={() => toggleFreeNavigationMode()}
                          aria-label={state.freeNavigationMode ? 'Ôn thi tự do: Bật' : 'Học dẫn dắt'}
                          className="min-h-[30px] px-2 text-xs cursor-pointer"
                        >
                          {state.freeNavigationMode ? (
                            <LockOpen1Icon className="w-3.5 h-3.5" aria-hidden />
                          ) : (
                            <LockClosedIcon className="w-3.5 h-3.5" aria-hidden />
                          )}
                          <span className="hidden 2xl:inline">
                            {state.freeNavigationMode ? 'Tự do' : 'Dẫn dắt'}
                          </span>
                        </ToolbarToggle>
                      }
                    />
                    <TooltipContent>
                      {state.freeNavigationMode
                        ? 'Ôn thi tự do đang bật (mở mọi bước)'
                        : 'Bật để xem tự do mọi bước không cần mở khóa tuần tự'}
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <ToolbarButton
                          type="button"
                          onClick={() => {
                            if (window.confirm('Đặt lại tiến độ học tập về ban đầu?')) {
                              resetProgress();
                            }
                          }}
                          aria-label="Đặt lại tiến độ"
                          className="min-h-[30px] px-2 cursor-pointer"
                        >
                          <ResetIcon className="w-3.5 h-3.5" aria-hidden />
                        </ToolbarButton>
                      }
                    />
                    <TooltipContent>Đặt lại tiến độ bài học</TooltipContent>
                  </Tooltip>
                </ToolbarGroup>

                <ToolbarSeparator orientation="vertical" />
              </>
            )}

            <Tooltip>
              <TooltipTrigger
                render={
                  <ToolbarButton
                    ref={referenceButtonRef}
                    type="button"
                    data-testid="open-reference-drawer-btn"
                    onClick={onOpenReference}
                    aria-label="Sổ tay Ký hiệu"
                    className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-[32px] px-2.5 text-xs font-semibold cursor-pointer"
                  >
                    <ReaderIcon className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden />
                    <span className="hidden sm:inline">Sổ tay Ký hiệu</span>
                  </ToolbarButton>
                }
              />
              <TooltipContent>Mở Sổ tay Ký hiệu &amp; Công thức</TooltipContent>
            </Tooltip>
          </Toolbar>

          {/* Focus Tunnel Mode Switch (sibling to Toolbar to avoid nested glass) */}
          <SwitchLabel
            className="gap-1.5 cursor-pointer shrink-0 min-h-[44px] sm:min-h-[36px] px-1"
            title="Focus Tunnel Mode (Alt+F): ẩn thanh nổi và thu gọn các bước đã xong"
          >
            <Switch
              checked={hubState.focusMode}
              onCheckedChange={() => toggleFocusMode()}
              aria-label="Tập trung"
              className="cursor-pointer"
            />
            <span className="hidden md:inline text-xs font-semibold">Tập trung</span>
          </SwitchLabel>

          {!embedded && (
            <ToggleGroup
              aria-label="Chế độ giao diện Sáng Tối"
              value={[state.theme]}
              onValueChange={(values) => {
                const next = values[0] as ThemeMode | undefined;
                if (next) setTheme(next);
              }}
            >
              {themeOptions.map(({ mode, label, Icon }) => (
                <Toggle
                  key={mode}
                  value={mode}
                  title={label}
                  aria-label={label}
                  className="min-h-[30px] px-2 cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden />
                </Toggle>
              ))}
            </ToggleGroup>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
};
