import React, { useLayoutEffect, useMemo, useRef } from 'react';
import {
  DashboardIcon,
  DesktopIcon,
  FileTextIcon,
  HomeIcon,
  LightningBoltIcon,
  MagnifyingGlassIcon,
  MixIcon,
  MoonIcon,
  ReaderIcon,
  SunIcon,
} from '@radix-ui/react-icons';
import { LiquiGlass } from '@liqui-design/glass';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/liqui/select';
import { TabBar, TabBarItem } from '@/components/ui/liqui/tab-bar';
import { Toggle } from '@/components/ui/liqui/toggle';
import { ToggleGroup } from '@/components/ui/liqui/toggle-group';
import { Toolbar, ToolbarButton, ToolbarGroup } from '@/components/ui/liqui/toolbar';
import type { ThemeMode } from '../../store/progressStore';
import type { CourseManifest, HubRouteId } from '../types';
import { APP_VERSION } from '../version';
import { SceneTransition } from './SceneTransition';
import './liqui-shell.css';

export interface LiquiAppShellProps {
  route: HubRouteId;
  activeCourse: CourseManifest;
  courses: CourseManifest[];
  focusMode: boolean;
  theme: ThemeMode;
  streakCount: number;
  onNavigate: (route: HubRouteId) => void;
  onSelectCourse: (courseId: string) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onOpenSearch: () => void;
  onOpenChangelog: () => void;
  renderScene: (route: HubRouteId) => React.ReactNode;
}

const DESTINATIONS: ReadonlyArray<{
  id: HubRouteId;
  label: string;
  shortLabel: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}> = [
  { id: 'home', label: 'Trang chủ', shortLabel: 'Trang chủ', Icon: HomeIcon },
  { id: 'dashboard', label: 'Tiến độ', shortLabel: 'Tiến độ', Icon: DashboardIcon },
  { id: 'learn', label: 'Học tập', shortLabel: 'Học', Icon: ReaderIcon },
  { id: 'labs', label: 'Phòng Lab', shortLabel: 'Lab', Icon: MixIcon },
  { id: 'exams', label: 'Luyện đề', shortLabel: 'Đề thi', Icon: FileTextIcon },
];

const THEMES: ReadonlyArray<{
  id: ThemeMode;
  label: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}> = [
  { id: 'light', label: 'Chế độ Sáng', Icon: SunIcon },
  { id: 'dark', label: 'Chế độ Tối', Icon: MoonIcon },
  { id: 'system', label: 'Theo hệ thống', Icon: DesktopIcon },
];

const brandAssetBase = `${import.meta.env.BASE_URL}branding/`;
const brandLogoUrl = `${brandAssetBase}studyhub-logo.webp`;
const brandFaviconUrl = `${brandAssetBase}studyhub-favicon.png`;
const brandLogoStyle = {
  '--studyhub-brand-image': `url("${brandLogoUrl}")`,
} as React.CSSProperties;
const landingGlass = { blur: 0, frost: 0, refraction: 0 };

export const LiquiAppShell: React.FC<LiquiAppShellProps> = ({
  route,
  activeCourse,
  courses,
  focusMode,
  theme,
  streakCount,
  onNavigate,
  onSelectCourse,
  onThemeChange,
  onOpenSearch,
  onOpenChangelog,
  renderScene,
}) => {
  const selectableCourses = useMemo(
    () => courses.filter((course) => course.modules.length > 0),
    [courses],
  );
  const shortCode = activeCourse.code.replace(/^UET · /, '').split(' / ')[0];
  const isLanding = route === 'home';
  const hideChrome = focusMode && route === 'learn';
  const glassOverrides = isLanding ? landingGlass : undefined;
  const wasLanding = useRef(isLanding);

  useLayoutEffect(() => {
    if (isLanding && !wasLanding.current && document.scrollingElement) {
      document.scrollingElement.scrollTop = 0;
    }
    wasLanding.current = isLanding;
  }, [isLanding]);

  const chromeStart = (
    <div className="lq-shell__identity">
      <LiquiGlass
        material="clear"
        radius={24}
        className="lq-shell__brand-seat"
        {...glassOverrides}
      >
        <button
          type="button"
          className="lq-shell__brand-btn"
          aria-label="STUDYHUB – Trang chủ"
          onClick={() => onNavigate('home')}
        >
          <span className="lq-shell__brand-art" style={brandLogoStyle}>
            <picture>
              {!isLanding && <source media="(max-width: 1160px)" srcSet={brandFaviconUrl} />}
              <img src={brandLogoUrl} width={488} height={93} alt="" />
            </picture>
          </span>
        </button>
      </LiquiGlass>

      {route === 'learn' && (
        <Select
          value={activeCourse.id}
          onValueChange={(nextId) => {
            if (typeof nextId === 'string' && nextId) {
              onSelectCourse(nextId);
            }
          }}
        >
          <SelectTrigger
            data-testid="global-course-select"
            aria-label={`Chọn môn học · ${activeCourse.code} · ${activeCourse.shortTitle}`}
            glass={{ material: 'frost', radius: 22, blur: 1 }}
            className="!min-w-0 max-w-[104px] sm:max-w-[220px] min-h-[44px] cursor-pointer"
          >
            <SelectValue className="flex items-center gap-1.5 min-w-0 text-[12px]">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: activeCourse.accentHex }}
                aria-hidden="true"
              />
              <span className="font-semibold truncate">{shortCode}</span>
              <span className="lq-shell__course-name text-[var(--lq-text-dim)] truncate">
                {activeCourse.shortTitle}
              </span>
            </SelectValue>
          </SelectTrigger>

          <SelectContent
            align="start"
            sideOffset={8}
            className="lq-shell-picker__popup w-[min(310px,calc(100vw-24px))]"
            glass={{ material: 'frost', elevated: true, radius: 20, blur: 1.5 }}
          >
            <SelectGroup>
              <SelectGroupLabel>Học phần STUDYHUB</SelectGroupLabel>
              {selectableCourses.map((course) => (
                <SelectItem
                  key={course.id}
                  value={course.id}
                  label={`${course.shortTitle} · ${course.code}`}
                  className="min-h-[44px] py-1.5 cursor-pointer"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: course.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex flex-col">
                      <strong className="text-[13px] font-semibold truncate">{course.shortTitle}</strong>
                      <small className="text-[11px] opacity-80 truncate">
                        {course.code} · {course.modules.length} chặng
                      </small>
                    </span>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    </div>
  );

  const chromeEnd = (
    <div className="lq-shell__tools">
      <Toolbar
        aria-label="Công cụ nhanh STUDYHUB"
        glass={{ material: 'clear', radius: 22, ...glassOverrides }}
      >
        <ToolbarGroup>
          {!isLanding && (
            <>
              <ToolbarButton
                type="button"
                onClick={onOpenChangelog}
                title="Xem nhật ký cập nhật"
                aria-label={`Phiên bản ${APP_VERSION} · Xem nhật ký cập nhật`}
                className="lq-shell__version-btn min-h-[36px] text-[12px] font-semibold cursor-pointer"
              >
                {APP_VERSION}
              </ToolbarButton>

              <ToolbarButton
                type="button"
                onClick={() => onNavigate('dashboard')}
                aria-label={`Chuỗi học: ${streakCount} ngày – mở Tiến độ`}
                className="lq-shell__streak-btn min-h-[36px] text-[12px] font-semibold cursor-pointer"
                style={{ color: 'var(--warning-text)' }}
              >
                <LightningBoltIcon className="w-4 h-4" aria-hidden />
                <span>{streakCount}</span>
              </ToolbarButton>
            </>
          )}

          <ToolbarButton
            type="button"
            data-testid="shell-search-trigger"
            onClick={onOpenSearch}
            aria-label="Tìm kiếm nhanh (Ctrl+K)"
            className="lq-shell__search-btn min-h-[36px] text-[12px] font-semibold cursor-pointer"
          >
            <MagnifyingGlassIcon className="w-4 h-4" aria-hidden />
            <kbd className="lq-shell__search-kbd text-[11px] opacity-75 font-sans">Ctrl K</kbd>
          </ToolbarButton>
        </ToolbarGroup>
      </Toolbar>

      <ToggleGroup
        aria-label="Chế độ giao diện"
        value={[theme]}
        onValueChange={(values) => {
          const next = values[0] as ThemeMode | undefined;
          if (next) {
            onThemeChange(next);
          }
        }}
        glass={{ material: 'clear', radius: 22, ...glassOverrides }}
      >
        {THEMES.map(({ id, label, Icon }) => (
          <Toggle
            key={id}
            value={id}
            title={label}
            aria-label={label}
            className="lq-shell__theme-toggle min-h-[34px] px-2.5 cursor-pointer"
          >
            <Icon className="w-4 h-4" aria-hidden />
          </Toggle>
        ))}
      </ToggleGroup>
    </div>
  );

  const panels = (
    <>
      <div
        id={`lq-scene-panel-${route}`}
        role="tabpanel"
        aria-labelledby={`lq-scene-tab-${route}`}
        tabIndex={-1}
        className="w-full flex-1 flex flex-col outline-none"
      >
        <SceneTransition
          sceneKey={`${route}-${activeCourse.id}`}
          className="w-full flex-1 flex flex-col"
        >
          <React.Suspense
            fallback={
              <div role="status" className="px-4 py-8 text-center text-sm text-[var(--text-secondary)]">
                Đang tải nội dung…
              </div>
            }
          >
            {renderScene(route)}
          </React.Suspense>
        </SceneTransition>
      </div>

      {DESTINATIONS.filter(({ id }) => id !== route).map(({ id }) => (
        <div
          key={id}
          id={`lq-scene-panel-${id}`}
          role="tabpanel"
          aria-labelledby={`lq-scene-tab-${id}`}
          hidden
        />
      ))}
    </>
  );

  return (
    <div
      data-testid="liqui-app-shell"
      className="lq-shell relative min-h-screen w-full flex flex-col transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-primary)',
      }}
    >
      <TabBar
        value={route}
        onValueChange={(next) => {
          if (typeof next === 'string') {
            onNavigate(next as HubRouteId);
          }
        }}
        lens={{ curvature: 0.2, dispersion: 0 }}
        glass={{ material: 'clear', radius: 28, ...glassOverrides }}
        showPill={!isLanding}
        chromeStart={chromeStart}
        chromeEnd={chromeEnd}
        chromeHidden={hideChrome}
        chromeClassName={isLanding ? 'lq-shell__header lq-shell__header--landing' : 'lq-shell__header'}
        chromeInnerClassName="lq-shell__layout"
        navClassName="lq-shell__nav"
        listAriaLabel="Điều hướng phân khu STUDYHUB"
        panels={panels}
        className="max-w-full"
      >
        {DESTINATIONS.map(({ id, label, shortLabel, Icon }) => (
          <TabBarItem
            key={id}
            id={`lq-scene-tab-${id}`}
            value={id}
            aria-controls={`lq-scene-panel-${id}`}
            aria-label={label}
            icon={<Icon className="w-[18px] h-[18px]" aria-hidden />}
            className="lq-shell__tabbar-item cursor-pointer min-h-[44px]"
          >
            <span className="lq-shell__nav-label">{label}</span>
            <span className="lq-shell__nav-compact">{shortLabel}</span>
          </TabBarItem>
        ))}
      </TabBar>
    </div>
  );
};
