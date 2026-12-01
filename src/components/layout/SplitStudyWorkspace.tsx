import React, { useState } from 'react';
import { Component1Icon, ReaderIcon } from '@radix-ui/react-icons';
import { Tabs, TabsIndicator, TabsList, TabsTab } from '@/components/ui/liqui/tabs';

export interface SplitStudyWorkspaceProps {
  storyPane: React.ReactNode;
  workbenchPane: React.ReactNode;
  hasActiveChallenge?: boolean;
  storyScrollRef?: React.RefObject<HTMLDivElement | null>;
  storyTabLabel?: string;
  workbenchTabLabel?: string;
  activeMobileTab?: 'story' | 'workbench';
  onMobileTabChange?: (tab: 'story' | 'workbench') => void;
}

export const SplitStudyWorkspace: React.FC<SplitStudyWorkspaceProps> = ({
  storyPane,
  workbenchPane,
  hasActiveChallenge = false,
  storyScrollRef,
  storyTabLabel = 'Bài giảng dẫn dắt',
  workbenchTabLabel = 'Bàn thực hành',
  activeMobileTab,
  onMobileTabChange,
}) => {
  const [internalMobileTab, setInternalMobileTab] = useState<'story' | 'workbench'>('story');
  const mobileTab = activeMobileTab ?? internalMobileTab;

  const setMobileTab = (next: 'story' | 'workbench') => {
    if (onMobileTabChange) {
      onMobileTabChange(next);
    } else {
      setInternalMobileTab(next);
    }
  };

  return (
    <div className="relative z-10 w-full h-[calc(100vh-9.6rem)] md:h-[calc(100vh-9.0rem)] lg:h-[calc(100vh-6.9rem)] flex flex-col lg:flex-row overflow-hidden">
      {/* Mobile / Tablet Liqui Tabs (< 1024px) — swaps CSS visibility only, keeping single subtree mounted */}
      <div
        className="lg:hidden shrink-0 border-b px-2.5 py-1.5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <Tabs
          value={mobileTab}
          onValueChange={(next) => {
            if (next === 'story' || next === 'workbench') {
              setMobileTab(next);
            }
          }}
        >
          <TabsList aria-label="Chuyển giữa bài giảng và bàn thực hành" className="w-full">
            <TabsTab
              value="story"
              aria-controls="split-study-story-pane"
              className="min-h-[44px] py-2 cursor-pointer"
            >
              <ReaderIcon className="w-3.5 h-3.5 shrink-0" aria-hidden />
              <span>{storyTabLabel}</span>
            </TabsTab>

            <TabsTab
              value="workbench"
              aria-controls="split-study-workbench-pane"
              className="min-h-[44px] py-2 cursor-pointer"
            >
              <Component1Icon className="w-3.5 h-3.5 shrink-0" aria-hidden />
              <span>{workbenchTabLabel}</span>
              {hasActiveChallenge && (
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
              )}
            </TabsTab>

            <TabsIndicator />
          </TabsList>
        </Tabs>
      </div>

      {/* Left Pane (45% on desktop): Guided Interactive Story */}
      <main
        id="split-study-story-pane"
        ref={storyScrollRef}
        className={`${
          mobileTab === 'story' ? 'flex' : 'hidden'
        } lg:flex flex-col w-full lg:w-[45%] xl:w-[44%] h-full overflow-y-auto border-r`}
        style={{
          backgroundColor: 'transparent',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="w-full max-w-[68ch] mx-auto px-4 sm:px-7 py-6 sm:py-8">
          {storyPane}
        </div>
      </main>

      {/* Right Pane (55% on desktop): Sticky Live Workbench */}
      <section
        id="split-study-workbench-pane"
        aria-label="Bàn thực hành tương tác trực tiếp"
        className={`${
          mobileTab === 'workbench' ? 'flex' : 'hidden'
        } lg:flex flex-col w-full lg:w-[55%] xl:w-[56%] h-full overflow-y-auto`}
        style={{
          backgroundColor: 'transparent',
        }}
      >
        <div className="w-full h-full p-3 sm:p-5 flex flex-col">
          {workbenchPane}
        </div>
      </section>
    </div>
  );
};
