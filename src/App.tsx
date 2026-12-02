import React, { lazy, useEffect, useMemo, useState } from 'react';
import { Button } from './components/ui/liqui/button';
import { ALL_COURSES, findCourseById } from './courses/registry';
import { DashboardPage } from './platform/pages/DashboardPage';
import { HomePage } from './platform/pages/HomePage';
import { HubProvider, useHub } from './platform/store/hubStore';
import { hasEssayExam, HubRouteId } from './platform/types';
import { ChangelogModal } from './platform/ui/ChangelogModal';
import { CommandPalette, CommandPaletteAction } from './platform/ui/CommandPalette';
import { LiquiAppShell } from './platform/ui/LiquiAppShell';
import { APP_VERSION } from './platform/version';
import { isThemeDark, ProgressProvider, useProgress } from './store/progressStore';

function UnavailableScene() {
  const { navigate } = useHub();

  return (
    <div className="space-y-3 px-4 py-8 text-center">
      <p role="alert">Không tải được nội dung. Hãy kiểm tra kết nối và tải lại trang.</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button type="button" variant="accent" onClick={() => window.location.reload()}>
          Tải lại trang
        </Button>
        <Button type="button" variant="glass" onClick={() => navigate('home')}>
          Về trang chủ
        </Button>
      </div>
    </div>
  );
}

const unavailableScene = { default: UnavailableScene };

const LearnPage = lazy<typeof import('./platform/pages/LearnPage').LearnPage>(() => import('./platform/pages/LearnPage')
  .then((module) => ({ default: module.LearnPage }), () => unavailableScene));
const LabsPage = lazy<typeof import('./platform/pages/LabsPage').LabsPage>(() => import('./platform/pages/LabsPage')
  .then((module) => ({ default: module.LabsPage }), () => unavailableScene));
const ExamArenaPage = lazy<typeof import('./platform/pages/ExamArenaPage').ExamArenaPage>(() => import('./platform/pages/ExamArenaPage')
  .then((module) => ({ default: module.ExamArenaPage }), () => unavailableScene));

const StudyHubShellInner: React.FC = () => {
  const { state: hubState, navigate, selectCourse, toggleFocusMode } = useHub();
  const { state: progressState, selectLesson, setTheme } = useProgress();
  const activeCourse = useMemo(
    () => findCourseById(hubState.activeCourseId),
    [hubState.activeCourseId],
  );

  const [changelogOpen, setChangelogOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [externalRefOpen, setExternalRefOpen] = useState(false);

  const isDark = isThemeDark(progressState.theme);

  // Global keyboard shortcuts: Ctrl/Cmd+K -> Search; Alt+F -> Focus Tunnel; Alt+1..5 -> Switch Pages
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
        return;
      }
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        if (e.key.toLowerCase() === 'f') {
          e.preventDefault();
          toggleFocusMode();
          return;
        }
        const routeByDigit: Record<string, HubRouteId> = {
          '1': 'home',
          '2': 'dashboard',
          '3': 'learn',
          '4': 'labs',
          '5': 'exams',
        };
        const target = routeByDigit[e.key];
        if (target) {
          e.preventDefault();
          navigate(target);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, toggleFocusMode]);

  const commandActions = useMemo<CommandPaletteAction[]>(() => {
    const list: CommandPaletteAction[] = [
      {
        id: 'nav-home',
        category: 'Trang',
        title: 'Home — Trang chủ STUDYHUB & Kệ môn học',
        subtitle: `Phiên bản ${APP_VERSION}`,
        onSelect: () => navigate('home'),
      },
      {
        id: 'nav-dashboard',
        category: 'Trang',
        title: 'Dashboard — Study Streak & Thống kê 56 ngày',
        onSelect: () => navigate('dashboard'),
      },
      {
        id: 'nav-learn',
        category: 'Trang',
        title: `Học tập — ${activeCourse.title}`,
        onSelect: () => navigate('learn'),
      },
      {
        id: 'nav-labs',
        category: 'Trang',
        title: 'Phòng Lab — Công cụ thực hành tự do',
        onSelect: () => navigate('labs'),
      },
      {
        id: 'nav-exams',
        category: 'Trang',
        title: 'Luyện đề Cuối kỳ (Exam Arena · Beta)',
        onSelect: () => navigate('exams'),
      },
      {
        id: 'open-changelog',
        category: 'Hệ thống',
        title: `Nhật ký cập nhật (${APP_VERSION} Change Logs)`,
        onSelect: () => setChangelogOpen(true),
      },
      {
        id: 'open-formula-sheet',
        category: 'Công thức',
        title: 'Sổ tay Ký hiệu & Công thức LaTeX',
        onSelect: () => {
          navigate('learn');
          setExternalRefOpen(true);
        },
      },
      {
        id: 'toggle-focus-mode',
        category: 'Tập trung',
        title: hubState.focusMode
          ? 'Tắt Focus Tunnel Mode (Alt+F)'
          : 'Bật Focus Tunnel Mode — Ẩn nhiễu & Thu gọn bước cũ (Alt+F)',
        onSelect: () => {
          toggleFocusMode();
        },
      },
    ];

    for (const c of ALL_COURSES) {
      if (c.modules.length === 0) continue;
      list.push({
        id: `course-${c.id}`,
        category: 'Môn học',
        title: `${c.code} — ${c.title}`,
        subtitle: `${c.modules.length} Chặng`,
        onSelect: () => {
          selectCourse(c.id);
          navigate('learn');
        },
      });
    }

    for (const mod of activeCourse.modules) {
      for (const lesson of mod.lessons) {
        list.push({
          id: `lesson-${lesson.id}`,
          category: `Chặng ${mod.order}`,
          title: `${lesson.orderLabel} · ${lesson.title}`,
          subtitle: lesson.slideRange,
          onSelect: () => {
            selectLesson(lesson.id);
            navigate('learn');
          },
        });
      }
    }

    for (const exam of activeCourse.exams) {
      list.push({
        id: `exam-${exam.id}`,
        category: 'Đề thi',
        title: `${exam.code}: ${exam.title}`,
        subtitle: exam.semesterLabel,
        onSelect: () => navigate('exams'),
      });
    }

    if (hasEssayExam(activeCourse) && activeCourse.essayStudy) {
      const es = activeCourse.essayStudy;
      list.push({
        id: `exam-${es.exam.id}`,
        category: 'Đề thi',
        title: `${activeCourse.code}: Đề bốc ${es.exam.questionCount}/${es.questions.length} câu`,
        subtitle: `${es.exam.durationMinutes} phút · ${es.exam.totalPoints} điểm luyện tập`,
        onSelect: () => navigate('exams'),
      });
    }

    return list;
  }, [activeCourse, hubState.focusMode, navigate, selectCourse, selectLesson, toggleFocusMode]);

  return (
    <>
      <LiquiAppShell
        route={hubState.activeRoute}
        activeCourse={activeCourse}
        courses={ALL_COURSES}
        focusMode={hubState.focusMode}
        theme={progressState.theme}
        streakCount={hubState.streak.currentStreak}
        onNavigate={navigate}
        onSelectCourse={selectCourse}
        onThemeChange={setTheme}
        onOpenSearch={() => setCommandOpen(true)}
        onOpenChangelog={() => setChangelogOpen(true)}
        renderScene={(sceneRoute) => {
          switch (sceneRoute) {
            case 'home':
              return (
                <HomePage
                  courses={ALL_COURSES}
                  isDark={isDark}
                  onOpenChangelog={() => setChangelogOpen(true)}
                  onOpenCommandPalette={() => setCommandOpen(true)}
                />
              );
            case 'dashboard':
              return <DashboardPage courses={ALL_COURSES} activeCourse={activeCourse} />;
            case 'learn':
              return (
                <LearnPage
                  course={activeCourse}
                  externalReferenceOpen={externalRefOpen}
                  onCloseExternalReference={() => setExternalRefOpen(false)}
                />
              );
            case 'labs':
              return <LabsPage course={activeCourse} onGoLearn={() => navigate('learn')} />;
            case 'exams':
              return <ExamArenaPage course={activeCourse} onGoLearn={() => navigate('learn')} />;
          }
        }}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        actions={commandActions}
      />

      <ChangelogModal
        open={changelogOpen}
        onClose={() => setChangelogOpen(false)}
      />
    </>
  );
};

const ProgressStreakBridge: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { state, recordStudyActivity } = useHub();
  const activeCourse = findCourseById(state.activeCourseId);
  const firstLessonId =
    activeCourse.modules[0]?.lessons[0]?.id ?? 'lesson-1-1';

  return (
    <ProgressProvider
      defaultLessonId={firstLessonId}
      onStepCompleted={() => recordStudyActivity()}
    >
      {children}
    </ProgressProvider>
  );
};

const availableCourseIds = ALL_COURSES.map((course) => course.id);

export const App: React.FC = () => {
  const defaultCourseId = ALL_COURSES[0]?.id ?? 'is2099';
  return (
    <HubProvider defaultCourseId={defaultCourseId} availableCourseIds={availableCourseIds}>
      <ProgressStreakBridge>
        <StudyHubShellInner />
      </ProgressStreakBridge>
    </HubProvider>
  );
};

export default App;
