import React, { useId, useState } from 'react';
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
  const rawId = useId();
  const safeUid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const storyTabId = `split-study-tab-story-${safeUid}`;
  const workbenchTabId = `split-study-tab-workbench-${safeUid}`;
  const storyPanelId = `split-study-story-pane-${safeUid}`;
  const workbenchPanelId = `split-study-workbench-pane-${safeUid}`;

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
        className="lg:hidden shrink-0 border-b px-2 sm:px-2.5 py-1.5"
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
          <TabsList aria-label="Chuyển giữa bài giảng và bàn thực hành" className="w-full min-w-0">
            <TabsTab
              id={storyTabId}
              value="story"
              aria-controls={storyPanelId}
              className="min-w-0 flex-1 min-h-[44px] px-2 sm:px-3 py-1.5 text-[12px] sm:text-[13px] whitespace-normal text-center leading-tight cursor-pointer"
            >
              <ReaderIcon className="w-3.5 h-3.5 shrink-0" aria-hidden />
              <span className="min-w-0 break-words">{storyTabLabel}</span>
            </TabsTab>

            <TabsTab
              id={workbenchTabId}
              value="workbench"
              aria-controls={workbenchPanelId}
              className="min-w-0 flex-1 min-h-[44px] px-2 sm:px-3 py-1.5 text-[12px] sm:text-[13px] whitespace-normal text-center leading-tight cursor-pointer"
            >
              <Component1Icon className="w-3.5 h-3.5 shrink-0" aria-hidden />
              <span className="min-w-0 break-words">{workbenchTabLabel}</span>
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
      <div
        id={storyPanelId}
        role="tabpanel"
        aria-labelledby={storyTabId}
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
      </div>

      {/* Right Pane (55% on desktop): Sticky Live Workbench */}
      <div
        id={workbenchPanelId}
        role="tabpanel"
        aria-labelledby={workbenchTabId}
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
      </div>
    </div>
  );
};
