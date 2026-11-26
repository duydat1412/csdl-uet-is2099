import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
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

describe('ReferenceDrawer manifest tabs', () => {
  it('shows manifest reference tabs and falls back to formulas after a course change', () => {
    const { rerender } = render(
      <HubProvider defaultCourseId={COURSE_WITH_CUSTOM_TAB.id}>
        <ReferenceDrawer open onClose={() => {}} course={COURSE_WITH_CUSTOM_TAB} />
      </HubProvider>,
    );

    const bigOTab = screen.getByRole('button', {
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
      screen.queryByRole('button', { name: 'Bảng tra Big-O & Chọn Cấu trúc dữ liệu UET' }),
    ).toBeNull();
    expect(screen.getByRole('heading', { name: 'Công thức B' })).toBeVisible();
  });
});
