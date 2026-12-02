import { useRef, useState } from 'react';
import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HubProvider } from '../../platform/store/hubStore';
import { CourseManifest } from '../../platform/types';
import { ReferenceDrawer } from './ReferenceDrawer';

const COURSE_WITH_CUSTOM_TAB: CourseManifest = {
  id: 'fixture-custom-ref',
  code: 'UET · FIXTURE1',
  title: 'Môn Kiểm thử A',
  shortTitle: 'Kiểm thử A',
  faculty: 'UET',
  semesterTag: 'Test',
  accentHex: '#10B981',
  status: 'active',
  summary: 'Fixture course A',
  modules: [],
  labs: [],
  exams: [],
  formulaSections: [
    { id: 'f-a', title: 'Công thức A', markdownLatex: '$T(n) = O(n)$' },
  ],
  formulaTabLabel: 'Công thức & Bất biến cốt lõi',
  referenceTabs: [
    {
      id: 'big-o',
      label: 'Bảng tra Big-O & Chọn Cấu trúc dữ liệu UET',
      sections: [
        {
          id: 'bin-search',
          title: 'Tìm kiếm nhị phân',
          markdownLatex: 'Độ phức tạp $O(\\log N)$.',
        },
      ],
    },
  ],
};

const COURSE_ONLY_FORMULAS: CourseManifest = {
  ...COURSE_WITH_CUSTOM_TAB,
  id: 'fixture-only-formulas',
  code: 'UET · FIXTURE2',
  title: 'Môn Kiểm thử B',
  shortTitle: 'Kiểm thử B',
  formulaSections: [
    { id: 'f-b', title: 'Công thức B', markdownLatex: '$T(n) = O(1)$' },
  ],
  formulaTabLabel: undefined,
  referenceTabs: undefined,
};

describe('ReferenceDrawer manifest tabs & focus return', () => {
  it('drawer-refocuses-its-trigger-and-falls-back-to-formulas', async () => {
    const { rerender, unmount } = render(
      <HubProvider defaultCourseId={COURSE_WITH_CUSTOM_TAB.id}>
        <ReferenceDrawer open onClose={() => {}} course={COURSE_WITH_CUSTOM_TAB} />
      </HubProvider>,
    );

    const bigOTab = screen.getByRole('tab', {
      name: 'Bảng tra Big-O & Chọn Cấu trúc dữ liệu UET',
    });
    fireEvent.click(bigOTab);
    expect(screen.getByRole('heading', { name: 'Tìm kiếm nhị phân' })).toBeVisible();

    rerender(
      <HubProvider defaultCourseId={COURSE_ONLY_FORMULAS.id}>
        <ReferenceDrawer open onClose={() => {}} course={COURSE_ONLY_FORMULAS} />
      </HubProvider>,
    );

    expect(
      screen.queryByRole('tab', { name: 'Bảng tra Big-O & Chọn Cấu trúc dữ liệu UET' }),
    ).toBeNull();
    expect(screen.getByRole('heading', { name: 'Công thức B' })).toBeVisible();
    unmount();

    // Verify trigger focus restoration after Escape / Close
    const Harness = () => {
      const [open, setOpen] = useState(false);
      const triggerRef = useRef<HTMLButtonElement>(null);
      return (
        <HubProvider defaultCourseId={COURSE_WITH_CUSTOM_TAB.id}>
          <button ref={triggerRef} type="button" onClick={() => setOpen(true)}>
            Mở sổ tay kiểm thử
          </button>
          <ReferenceDrawer
            open={open}
            onClose={() => setOpen(false)}
            course={COURSE_WITH_CUSTOM_TAB}
          />
        </HubProvider>
      );
    };

    render(<Harness />);
    const triggerBtn = screen.getByRole('button', { name: 'Mở sổ tay kiểm thử' });
    triggerBtn.focus();
    fireEvent.click(triggerBtn);

    const closeBtn = await screen.findByRole('button', { name: /Đóng sổ tay/i });
    expect(closeBtn).toBeVisible();
    fireEvent.click(closeBtn);

    await waitFor(() => {
      expect(screen.queryByRole('button', { name: /Đóng sổ tay/i })).toBeNull();
      expect(document.activeElement).toBe(triggerBtn);
    });
  });

  it('wires valid bidirectional aria-controls and aria-labelledby across IS2099, MAT1052, and PHI1002 tabs', async () => {
    const { findCourseById } = await import('../../courses/registry');
    for (const courseId of ['is2099', 'mat1052', 'phi1002']) {
      const course = findCourseById(courseId);
      const { unmount } = render(
        <HubProvider defaultCourseId={course.id}>
          <ReferenceDrawer open onClose={() => {}} course={course} />
        </HubProvider>,
      );

      const tabs = screen.getAllByRole('tab');
      expect(tabs.length).toBeGreaterThanOrEqual(1);
      for (const tab of tabs) {
        const panelId = tab.getAttribute('aria-controls');
        expect(panelId).toBeTruthy();
        const matches = document.querySelectorAll(`#${CSS.escape(panelId!)}`);
        expect(matches).toHaveLength(1);
        const panel = matches[0];
        expect(panel).toHaveAttribute('role', 'tabpanel');
        expect(tab.id).toBeTruthy();
        expect(panel.getAttribute('aria-labelledby')).toContain(tab.id);
      }

      unmount();
    }
  });
});
