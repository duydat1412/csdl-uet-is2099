import React, { useEffect, useMemo, useState } from 'react';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import type { CourseManifest } from '../types';

export interface CourseProgressTabsProps {
  courses: CourseManifest[];
  currentCourseId: string;
  renderProgress: (course: CourseManifest) => React.ReactNode;
}

export const CourseProgressTabs: React.FC<CourseProgressTabsProps> = ({
  courses,
  currentCourseId,
  renderProgress,
}) => {
  const selectableCourses = useMemo(
    () => courses.filter((course) => course.modules.length > 0),
    [courses],
  );

  const resolveInitialId = (preferredId: string) =>
    selectableCourses.some((c) => c.id === preferredId)
      ? preferredId
      : (selectableCourses[0]?.id ?? preferredId);

  const [viewedCourseId, setViewedCourseId] = useState<string>(() =>
    resolveInitialId(currentCourseId),
  );

  // Keep local viewed tab synchronized only when global activeCourseId genuinely changes
  useEffect(() => {
    setViewedCourseId(resolveInitialId(currentCourseId));
  }, [currentCourseId, selectableCourses]);

  const viewedCourse =
    selectableCourses.find((c) => c.id === viewedCourseId) ??
    selectableCourses[0] ??
    courses[0];

  if (!viewedCourse) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm sm:text-base font-bold">
          Tiến độ từng Chặng — {viewedCourse.shortTitle}
        </h2>
      </div>

      <Tabs
        value={viewedCourse.id}
        onValueChange={(nextId) => {
          if (typeof nextId === 'string' && nextId) {
            setViewedCourseId(nextId);
          }
        }}
      >
        <div
          data-testid="dashboard-tabs-scroll"
          className="w-full max-w-full overflow-x-auto pb-1"
        >
          <TabsList className="min-w-max sm:min-w-0 w-full">
            {selectableCourses.map((course) => {
              const shortCode = course.code.replace(/^UET · /, '').split(' / ')[0];
              return (
                <TabsTab
                  key={course.id}
                  value={course.id}
                  aria-label={`${course.code} · ${course.shortTitle}`}
                  title={`${course.code} · ${course.shortTitle}`}
                  className="min-w-[78px] sm:min-w-0 flex-1 shrink-0 px-2.5 text-xs cursor-pointer"
                >
                  {shortCode}
                </TabsTab>
              );
            })}
            <TabsIndicator data-testid="dashboard-course-tabs-indicator" />
          </TabsList>
        </div>

        {/* Stacked CSS Grid reserves the tallest course panel height while keeping inactive panels inert & hidden from a11y */}
        <div data-course-progress-grid className="grid grid-cols-1">
          {selectableCourses.map((course) => {
            const isActive = course.id === viewedCourse.id;
            return (
              <TabsPanel
                key={course.id}
                value={course.id}
                keepMounted
                inert={!isActive}
                aria-hidden={!isActive || undefined}
                data-panel-active={isActive ? 'true' : 'false'}
                className="col-start-1 row-start-1 pt-4"
              >
                {renderProgress(course)}
              </TabsPanel>
            );
          })}
        </div>
      </Tabs>
    </div>
  );
};
