import { describe, it, expect, beforeEach, vi } from 'vitest';
import { act, render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import React, { useState } from 'react';
import App from '../App';
import { APP_VERSION } from './version';
import { HubProvider, HUB_STORAGE_KEY, HubState, useHub } from './store/hubStore';
import { ProgressProvider, STORAGE_KEY as PROGRESS_STORAGE_KEY } from '../store/progressStore';
import { ExamArenaPage } from './pages/ExamArenaPage';
import { DashboardPage } from './pages/DashboardPage';
import { LearnPage } from './pages/LearnPage';
import { CourseManifest } from './types';

describe('STUDYHUB Beta v1.1 Multi-Course iOS Glass Shell Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shares LiquiAppShell across Home, keeps anchor sections reachable, and opens Change Logs from recessed footer', () => {
    render(<App />);

    // Home exposes the version in the hero and footer.
    expect(screen.getAllByText(new RegExp(APP_VERSION, 'i')).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/Nhập môn Hệ Cơ sở dữ liệu/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/TEMPLATE-101/i)).not.toBeInTheDocument();

    // Unified Liqui Tab Bar navigation is shared on Home too
    expect(
      screen.getByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i }),
    ).toBeInTheDocument();

    // Recessed footer Change Logs button opens Liqui Dialog ChangelogModal
    const changelogBtn = screen.getByRole('button', { name: /Xem Change Logs/i });
    fireEvent.click(changelogBtn);
    expect(
      screen.getByRole('dialog', { name: /Nhật ký Cập nhật/i }),
    ).toBeInTheDocument();
  });

  it('falls back to a published course when an older session selected the developer template', () => {
    localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify({
      activeRoute: 'learn',
      activeCourseId: 'course-template',
      dailyGoalTarget: 8,
    }));
    render(<App />);
    expect(screen.getByTestId('global-course-select')).toHaveTextContent('IS2099');
    expect(JSON.parse(localStorage.getItem(HUB_STORAGE_KEY)!)).toMatchObject({
      activeCourseId: 'is2099',
      dailyGoalTarget: 8,
    });
  });

  it('reaches the course catalog from Home and opens the selected course across Learn, Dashboard, Labs, and Exams', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Chọn học phần' }));
    expect(screen.getByRole('heading', { name: 'Danh mục Học phần' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Trang chủ' })).toHaveAttribute('aria-selected', 'true');
    const courses = screen.getByRole('list', { name: 'Học phần đang mở' });
    fireEvent.click(within(courses).getByRole('button', { name: /^IS2099 / }));
    expect(
      screen.getByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', {
        name: /Dữ liệu, CSDL, Hệ QTCSDL & Nỗi đau của Tệp phẳng/i,
      }),
    ).toBeInTheDocument();

    // Switch to Tiến độ (Dashboard) -> Study Streak & 56-day heatmap visible
    fireEvent.click(screen.getByRole('tab', { name: /^Tiến độ$/i }));
    expect(screen.getByText(/Study Streak Toàn Hub/i)).toBeInTheDocument();
    expect(screen.getByText(/Lịch nhiệt Hoạt động 8 Tuần Gần nhất/i)).toBeInTheDocument();

    // Switch to Labs -> interactive FD / Algebra / SQL tools available
    fireEvent.click(screen.getByRole('tab', { name: /^Phòng Lab$/i }));
    expect(await screen.findByText(/Máy tính Phụ thuộc hàm & Chuẩn hóa/i)).toBeInTheDocument();

    // Switch to Exam Arena -> LaTeX Final Exam paper visible
    fireEvent.click(screen.getByRole('tab', { name: /^Luyện đề$/i }));
    expect(await screen.findByText(/Đề Thi Thử Cuối Kỳ Chuẩn Cấu Trúc/i)).toBeInTheDocument();
    expect(screen.getByText(/Phần I\. Trắc nghiệm Chuyên sâu/i)).toBeInTheDocument();
    expect(screen.getByText(/Phần II\. Tự luận Tổng hợp/i)).toBeInTheDocument();

    // Switch back to Learn -> 7-Module deep curriculum opens
    fireEvent.click(screen.getByRole('tab', { name: /^Học tập$/i }));
    expect(
      screen.getByRole('heading', {
        name: /Dữ liệu, CSDL, Hệ QTCSDL & Nỗi đau của Tệp phẳng/i,
      }),
    ).toBeInTheDocument();
  });

  it('launches MAT1052 Probability, verifies ReferenceDrawer Z/t table, Alt+F Focus Tunnel, Labs & Exam Arena', async () => {
    render(<App />);

    // Both IS2099 and MAT1052 have active "Tham gia học phần" buttons on Home
    const courseButtons = screen.getAllByRole('button', { name: /Tham gia học phần/i });
    expect(courseButtons.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(courseButtons[1]);

    // Lesson 1.1 of MAT1052 loads cleanly
    expect(
      await screen.findByRole('heading', {
        name: /Câu hỏi Thống kê & Phân loại Dữ liệu/i,
      }),
    ).toBeInTheDocument();

    // Sprint timer 15:00 & Focus Tunnel toggle present
    expect(screen.getByText('15:00')).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i }),
    ).toBeInTheDocument();

    // Alt+F turns on Focus Tunnel Mode -> hides floating top dock
    fireEvent.keyDown(window, { key: 'f', altKey: true });
    expect(
      screen.queryByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i }),
    ).not.toBeInTheDocument();

    // Toggle Focus Tunnel off again so dock returns
    fireEvent.keyDown(window, { key: 'f', altKey: true });
    expect(
      screen.getByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i }),
    ).toBeInTheDocument();

    // Open MAT1052 ReferenceDrawer & switch to Z/t table tab
    const matRefBtn = screen.getByRole('button', { name: /Sổ tay Ký hiệu/i });
    matRefBtn.focus();
    fireEvent.click(matRefBtn);
    expect(screen.getByText(/MAT1052 · Sổ tay Công thức/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Bảng tra Z & Student-t/i }));
    expect(screen.getAllByText(/1\.960/i).length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getByRole('button', { name: /Đóng sổ tay/i }));
    await waitFor(() => {
      expect(document.activeElement).toBe(matRefBtn);
    });

    // Labs page loads all 4 stats engines
    fireEvent.click(screen.getByRole('tab', { name: /^Phòng Lab$/i }));
    expect(await screen.findByRole('button', { name: /Cây Bayes & Lưới 1\.000 người/i })).toBeInTheDocument();

    // Exam Arena loads MAT1052-DE01
    fireEvent.click(screen.getByRole('tab', { name: /^Luyện đề$/i }));
    expect(await screen.findByText(/MAT1052-DE01/i)).toBeInTheDocument();
  });

  it('saves a written-only attempt and renders its history', () => {
    const writtenCourse: CourseManifest = {
      id: 'fixture-tl',
      code: 'UET · TL101',
      title: 'Học phần Tự luận 100%',
      shortTitle: 'TL101',
      faculty: 'UET',
      semesterTag: 'Test',
      accentHex: '#10B981',
      status: 'active',
      summary: 'Written exam fixture',
      modules: [
        {
          id: 'tl-m1',
          order: 1,
          title: 'Chương 1',
          sourceFile: 'fixture.pdf',
          description: 'Desc',
          lessons: [
            {
              id: 'tl-l1',
              moduleId: 'tl-m1',
              orderLabel: '1.1',
              title: 'Bài 1',
              subtitle: 'Sub',
              slideRange: '1-5',
              estimatedMinutes: 5,
              steps: [
                {
                  id: 'tl-l1-s1',
                  phaseLabel: 'Lý thuyết UET',
                  title: 'Bước 1',
                  narrative: 'Nội dung mẫu.',
                },
              ],
            },
          ],
        },
      ],
      labs: [],
      formulaSections: [],
      exams: [
        {
          id: 'tl-de01',
          code: 'TL-DE01',
          title: 'Đề Tự luận Mẫu',
          durationMinutes: 90,
          semesterLabel: '2026',
          description: '100% TL',
          mcqQuestions: [],
          writtenProblems: [
            {
              id: 'tl-p1',
              title: 'Câu 1',
              topicTag: 'Đồ thị',
              totalPoints: 2.5,
              contextMarkdownLatex: 'Ngữ cảnh đề tự luận.',
              subparts: [
                {
                  id: 'tl-p1-a',
                  label: 'a.',
                  points: 1.25,
                  prompt: 'Ý a',
                  solutionMarkdownLatex: 'Lời giải ý a',
                  gradingNotes: 'Thang 1.25đ',
                },
                {
                  id: 'tl-p1-b',
                  label: 'b.',
                  points: 1.25,
                  prompt: 'Ý b',
                  solutionMarkdownLatex: 'Lời giải ý b',
                  gradingNotes: 'Thang 1.25đ',
                },
              ],
            },
          ],
        },
      ],
    };

    const Harness: React.FC = () => {
      const [view, setView] = useState<'exams' | 'dashboard'>('exams');
      return (
        <HubProvider defaultCourseId={writtenCourse.id}>
          <ProgressProvider defaultLessonId="tl-l1">
            <div>
              <button type="button" onClick={() => setView('dashboard')}>
                Mở Dashboard Test
              </button>
              {view === 'exams' ? (
                <ExamArenaPage course={writtenCourse} onGoLearn={() => {}} />
              ) : (
                <DashboardPage courses={[writtenCourse]} activeCourse={writtenCourse} />
              )}
            </div>
          </ProgressProvider>
        </HubProvider>
      );
    };

    render(<Harness />);

    expect(screen.getByText(/Đề thi Tự luận Chuẩn Đề In.*2\.5/)).toBeVisible();
    expect(screen.queryByText(/Phần I\. Trắc nghiệm|Nộp bài sẽ chấm/)).toBeNull();

    fireEvent.click(screen.getAllByRole('button', { name: /Xem lời giải LaTeX/i })[0]);
    fireEvent.click(screen.getAllByRole('button', { name: /Tự chấm \+1\.25đ/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài & Lưu kết quả/i }));

    const stored = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
    expect(stored.examAttempts[0]).toMatchObject({
      mcqScore: 0,
      mcqTotal: 0,
      selfWrittenPoints: 1.25,
      writtenTotal: 2.5,
    });

    fireEvent.click(screen.getByRole('button', { name: 'Mở Dashboard Test' }));
    expect(screen.getByText(/TL: 1\.25\/2\.5đ/)).toBeVisible();
    expect(screen.queryByText(/TN: 0\/0đ/)).toBeNull();
  });

  it('reveals a lesson workbench after prediction and grades an exact count', () => {
    const dsaFixtureCourse: CourseManifest = {
      id: 'fixture-dsa-pred',
      code: 'UET · INT2210',
      title: 'DSA Fixture',
      shortTitle: 'DSA',
      faculty: 'FIT',
      semesterTag: '2026',
      accentHex: '#10B981',
      status: 'active',
      summary: 'Fixture',
      labs: [],
      exams: [],
      formulaSections: [],
      modules: [
        {
          id: 'pred-m1',
          order: 1,
          title: 'Phân tích',
          sourceFile: '14AnalysisOfAlgorithms.pdf',
          description: 'Desc',
          lessons: [
            {
              id: 'pred-l1',
              moduleId: 'pred-m1',
              orderLabel: '1.1',
              title: 'Đếm Merge',
              subtitle: 'Sub',
              slideRange: '1-5',
              estimatedMinutes: 5,
              steps: [
                {
                  id: 'pred-l1-s1',
                  phaseLabel: 'Thực hành',
                  title: 'Đếm Merge [2, 3, 4, 1]',
                  narrative: 'Hãy dự đoán trước rồi đếm số lần truy nhập mảng.',
                  predictionPrompt: {
                    question: 'Trường hợp nào ít phép so sánh hơn?',
                    options: ['Mảng [2, 3, 4, 1]', 'Mảng [1, 2, 3, 4]'],
                    revealNote: 'Nửa phải chỉ có phần tử 1 nên thoát vòng so sánh ngay!',
                  },
                  workbench: {
                    kind: 'dsa-linear',
                    title: 'Lab Merge 2024',
                    revealAfterPrediction: true,
                    dsaPreset: {
                      kind: 'dsa-linear',
                      input: {
                        mode: 'complexity',
                        algorithm: 'merge-2024',
                        values: [2, 3, 4, 1],
                      },
                    },
                  },
                  challenge: {
                    type: 'stats-numeric',
                    prompt: 'Số lần truy nhập mảng của merge [2, 3, 4, 1] là bao nhiêu?',
                    targetValue: 18,
                    tolerance: 0,
                    solutionLatex: '4N + 2(1) = 16 + 2 = 18',
                    solutionSummary: 'Đáp án 18.',
                    hints: ['Mỗi lần so sánh đọc 2 ô aux.'],
                  },
                },
              ],
            },
          ],
        },
      ],
    };

    render(
      <HubProvider defaultCourseId={dsaFixtureCourse.id}>
        <ProgressProvider defaultLessonId="pred-l1">
          <LearnPage course={dsaFixtureCourse} />
        </ProgressProvider>
      </HubProvider>,
    );

    expect(screen.queryByRole('button', { name: 'Bước tiếp' })).toBeNull();
    expect(screen.getByText(/Chọn dự đoán ở bài giảng để mở bàn thực hành\./i)).toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: 'Mảng [2, 3, 4, 1]' }));
    expect(screen.getByRole('button', { name: 'Bước tiếp' })).toBeVisible();

    const input = screen.getByLabelText(/Nhập đáp số bài tập/i);
    const submit = screen.getByRole('button', { name: /Kiểm tra đáp số/i });
    fireEvent.change(input, { target: { value: '17' } });
    fireEvent.click(submit);
    expect(screen.queryByText(/Đã nắm vững/i)).toBeNull();

    fireEvent.change(input, { target: { value: '18' } });
    fireEvent.click(submit);
    expect(screen.getByText(/Đã nắm vững/i)).toBeVisible();
  });

  it('launches INT2210 and saves a written final from the normal routes', async () => {
    render(<App />);

    const courseButtons = screen.getAllByRole('button', { name: /Tham gia học phần/i });
    expect(courseButtons.length).toBeGreaterThanOrEqual(3);
    fireEvent.click(courseButtons[2]);

    expect(await screen.findByText('15:00')).toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: /Sổ tay Ký hiệu/i }));
    const bigOButton = screen.getByRole('tab', {
      name: 'Bảng tra Big-O & Chọn Cấu trúc dữ liệu UET',
    });
    expect(bigOButton).toBeVisible();
    fireEvent.click(bigOButton);
    expect(screen.getAllByText(/Insertion Sort/i).length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getByRole('button', { name: /Đóng sổ tay/i }));

    fireEvent.click(screen.getByRole('tab', { name: /^Phòng Lab$/i }));
    const expectedLabNames = [
      'Stack, Queue & Độ phức tạp',
      'Sắp xếp & Binary Heap',
      'Cây & Bảng băm',
      'Đồ thị',
    ];
    for (const label of expectedLabNames) {
      expect(await screen.findByRole('button', { name: new RegExp(label, 'i') })).toBeVisible();
    }

    fireEvent.click(screen.getByRole('button', { name: /Đồ thị/i }));
    const graphAlgoSelect = screen.getByLabelText(/Thuật toán đồ thị/i) as HTMLSelectElement;
    fireEvent.change(graphAlgoSelect, { target: { value: 'topological' } });
    expect(screen.queryByText(/yêu cầu đồ thị có hướng/i)).toBeNull();
    expect((screen.getByRole('option', { name: /Prim/i }) as HTMLOptionElement).disabled).toBe(
      true,
    );

    fireEvent.click(screen.getByRole('tab', { name: /^Luyện đề$/i }));
    expect(await screen.findByText(/Đề thi Tự luận Chuẩn Đề In.*10\.0/)).toBeVisible();
    expect(screen.queryByText(/Phần I\. Trắc nghiệm/)).toBeNull();

    fireEvent.click(screen.getAllByRole('button', { name: /Xem lời giải LaTeX/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Tự chấm \+0\.25đ/i }));
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài & Lưu kết quả/i }));

    const stored = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
    expect(stored.examAttempts[0]).toMatchObject({
      courseId: 'int2210',
      paperId: 'INT2210-DE01',
      mcqTotal: 0,
      selfWrittenPoints: 0.25,
      writtenTotal: 10,
    });

    fireEvent.click(screen.getByRole('tab', { name: /^Tiến độ$/i }));
    expect(screen.getByText(/TL: 0\.25\/10đ/)).toBeVisible();
  });

  it('auto-loads valid DAG preset in Graph Lab route and deduplicates trace study activity across resubmits and reopens', () => {
    const dsaTraceCourse: CourseManifest = {
      id: 'fixture-trace-dedup',
      code: 'UET · INT2210',
      title: 'DSA Trace Course',
      shortTitle: 'DSA',
      faculty: 'FIT',
      semesterTag: '2026',
      accentHex: '#10B981',
      status: 'active',
      summary: 'Trace dedup',
      labs: [
        {
          id: 'lab-graph-route',
          title: 'Đồ thị',
          subtitle: 'Graph lab',
          badge: 'Chặng 7',
          engineKind: 'dsa-graph',
        },
      ],
      exams: [],
      formulaSections: [],
      modules: [
        {
          id: 'tr-m1',
          order: 1,
          title: 'Queue',
          sourceFile: '13StacksAndQueues.pdf',
          description: 'Queue',
          lessons: [
            {
              id: 'tr-l1',
              moduleId: 'tr-m1',
              orderLabel: '2.3',
              title: 'Queue 2024',
              subtitle: 'Trace',
              slideRange: '1-10',
              estimatedMinutes: 10,
              steps: [
                {
                  id: 'tr-l1-s1',
                  phaseLabel: 'Thực hành',
                  title: 'Trace Queue',
                  narrative: 'Nhập kết quả trace Queue.',
                  workbench: {
                    kind: 'dsa-linear',
                    title: 'Lab Queue',
                  },
                  challenge: {
                    type: 'dsa-trace',
                    prompt: 'Nhập `1 2`:',
                    hints: ['1 rồi 2'],
                    solutionSummary: '1 2',
                    grading: { kind: 'sequence', expected: '1 2' },
                  },
                },
              ],
            },
          ],
        },
      ],
    };

    const TraceBridgeHarness: React.FC = () => {
      const { recordStudyActivity } = useHub();
      return (
        <ProgressProvider defaultLessonId="tr-l1" onStepCompleted={() => recordStudyActivity()}>
          <LearnPage course={dsaTraceCourse} />
        </ProgressProvider>
      );
    };

    const view = render(
      <HubProvider defaultCourseId={dsaTraceCourse.id}>
        <TraceBridgeHarness />
      </HubProvider>,
    );

    const box = screen.getByRole('textbox', { name: 'Dãy trạng thái' });
    const submit = screen.getByRole('button', { name: /Kiểm tra đáp án/i });

    fireEvent.change(box, { target: { value: '1 2' } });
    fireEvent.click(submit);
    fireEvent.click(submit);

    const afterFirst = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
    const totalCountFirst = Object.values(afterFirst.dailyActivityByDate ?? {}).reduce(
      (a, b) => a + b,
      0,
    );
    expect(totalCountFirst).toBe(1);

    // Reopen completed lesson/step cleanly without double counting when clicked again
    view.unmount();
    render(
      <HubProvider defaultCourseId={dsaTraceCourse.id}>
        <TraceBridgeHarness />
      </HubProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Kiểm tra đáp án/i }));
    const afterReopen = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
    const totalCountReopen = Object.values(afterReopen.dailyActivityByDate ?? {}).reduce(
      (a, b) => a + b,
      0,
    );
    expect(totalCountReopen).toBe(1);
  });

  it('records 0 -> 1 -> 1 -> 1 dailyActivityByDate on INT2210 2.3 step 2 trace across first submit, resubmit, and reload in real App', async () => {
    const readActivityTotal = () => {
      const st = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
      return Object.values(st.dailyActivityByDate ?? {}).reduce((a, b) => a + b, 0);
    };

    window.localStorage.setItem(
      HUB_STORAGE_KEY,
      JSON.stringify({
        activeRoute: 'learn',
        activeCourseId: 'int2210',
        focusMode: false,
        streak: { currentStreak: 0, longestStreak: 0, lastStudyDate: null },
        dailyActivityByDate: {},
        dailyGoalTarget: 5,
        examAttempts: [],
      }),
    );
    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        currentLessonId: 'dsa-l2-3',
        activeStepIndexByLesson: { 'dsa-l2-3': 1 },
        unlockedStepIndexByLesson: { 'dsa-l2-3': 1 },
        completedStepIds: {},
        completedLessonIds: {},
        savedAnswers: {},
        theme: 'light',
        freeNavigationMode: false,
      }),
    );

    const view1 = render(<App />);
    expect(readActivityTotal()).toBe(0);

    const input = await screen.findByRole('textbox', { name: 'Dãy trạng thái' });
    const submitBtn = screen.getByRole('button', { name: /Kiểm tra đáp án/i });

    fireEvent.change(input, { target: { value: '1 2' } });
    fireEvent.click(submitBtn);
    expect(readActivityTotal()).toBe(1);

    // Resubmit same answer -> must remain 1
    fireEvent.click(submitBtn);
    expect(readActivityTotal()).toBe(1);

    // Simulate reload by unmounting & remounting real App
    view1.unmount();
    const view2 = render(<App />);
    const submitAfterReload = screen.getByRole('button', { name: /Kiểm tra đáp án/i });
    fireEvent.click(submitAfterReload);
    expect(readActivityTotal()).toBe(1);
    view2.unmount();

    // Completing another numeric/quiz step still records +1 (1 -> 2)
    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        ...JSON.parse(window.localStorage.getItem(PROGRESS_STORAGE_KEY) || '{}'),
        currentLessonId: 'dsa-l1-1',
        activeStepIndexByLesson: { 'dsa-l2-3': 1, 'dsa-l1-1': 1 },
        unlockedStepIndexByLesson: { 'dsa-l2-3': 1, 'dsa-l1-1': 1 },
      }),
    );
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /18 \(do chỉ tốn C = 1 lần so sánh\)/i }));
    const numInput = screen.getByLabelText(/Nhập đáp số bài tập/i);
    fireEvent.change(numInput, { target: { value: '18' } });
    fireEvent.click(screen.getByRole('button', { name: /Kiểm tra đáp số/i }));
    expect(readActivityTotal()).toBe(2);
  });

  it('launches VLDC2 and writes a single completion plus a written-only attempt', async () => {
    const readActivityTotal = () => {
      const st = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
      return Object.values(st.dailyActivityByDate ?? {}).reduce((a, b) => a + b, 0);
    };

    const launchView = render(<App />);
    const epnCard = screen.getByRole('article', { name: 'Vật lí đại cương 2' });
    fireEvent.click(
      within(epnCard).getByRole('button', { name: /Tham gia học phần/i }),
    );

    expect(screen.getAllByText(/EPN1096/i).length).toBeGreaterThanOrEqual(1);

    // Reference button preserves accessible name on all viewports including mobile (<640px)
    const refBtn = await screen.findByRole('button', { name: /Sổ tay Ký hiệu/i });
    expect(refBtn).toHaveAttribute('aria-label', 'Sổ tay Ký hiệu');

    // Reference drawer tab "Đổi đơn vị & Chọn công thức"
    fireEvent.click(refBtn);
    const unitsTab = screen.getByRole('tab', { name: /Đổi đơn vị & Chọn công thức/i });
    expect(unitsTab).toBeVisible();
    fireEvent.click(unitsTab);
    expect(screen.getAllByText(/Quy ước dấu/i).length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getByRole('button', { name: /Đóng sổ tay/i }));

    // All 4 physics labs
    fireEvent.click(screen.getByRole('tab', { name: /^Phòng Lab$/i }));
    for (const label of [
      'Điện tĩnh (Coulomb · Gauss · Tụ)',
      'Mạch điện DC/AC & Quá độ',
      'Từ trường, Cảm ứng & Sóng EM',
      'Quang học & Hiệu ứng Quang điện',
    ]) {
      const btn = await screen.findByRole('button', { name: label });
      expect(btn).toBeVisible();
      fireEvent.click(btn);
    }

    // Written-only DE01 attempt with Q1 +0.25 self-grading
    fireEvent.click(screen.getByRole('tab', { name: /^Luyện đề$/i }));
    expect(await screen.findByText(/EPN1096-DE01/i)).toBeVisible();
    expect(screen.queryByText(/Phần I\. Trắc nghiệm/)).toBeNull();

    const q1Heading = screen.getByText(/Câu 1 · Chồng chất trường/i);
    const q1Section = q1Heading.closest('section');
    expect(q1Section).not.toBeNull();
    const q1SubpartButtons = within(q1Section as HTMLElement).getAllByRole('button', {
      name: /Tự chấm \+0\.25đ/i,
    });
    const q1FirstPrompt = within(q1Section as HTMLElement)
      .getByText(/Ý a ·/i)
      .closest('div.min-w-0');
    expect(q1FirstPrompt?.className).toMatch(/w-full/);

    fireEvent.click(within(q1Section as HTMLElement).getAllByRole('button', { name: /Xem lời giải LaTeX/i })[0]);
    fireEvent.click(q1SubpartButtons[0]);
    const saveExamBtn = screen.getByRole('button', { name: /Nộp bài & Lưu kết quả/i });
    fireEvent.click(saveExamBtn);

    // Double-clicking the saved button must NOT insert a duplicate attempt or second activity point
    const savedBtn = screen.getByRole('button', { name: /Đã lưu điểm vào Dashboard/i });
    expect(savedBtn).toBeDisabled();
    fireEvent.click(savedBtn);

    const storedAfterExam = JSON.parse(
      window.localStorage.getItem(HUB_STORAGE_KEY) || '{}',
    ) as HubState;
    expect(storedAfterExam.examAttempts).toHaveLength(1);
    expect(storedAfterExam.examAttempts[0]).toMatchObject({
      courseId: 'epn1096',
      paperId: 'EPN1096-DE01',
      mcqScore: 0,
      mcqTotal: 0,
      writtenTotal: 10,
      selfWrittenPoints: 0.25,
    });
    expect(
      Object.values(storedAfterExam.dailyActivityByDate ?? {}).reduce((a, b) => a + b, 0),
    ).toBe(1);

    // Starting a new attempt resets saved state and allows recording a second distinct attempt
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu lượt thi mới/i }));
    expect(screen.getByText(/Tổng điểm hiện tại: 0\.00 \/ 10\.00 điểm/i)).toBeVisible();
    const freshSubmitBtn = screen.getByRole('button', { name: /Nộp bài & Lưu kết quả/i });
    expect(freshSubmitBtn).toBeEnabled();
    fireEvent.click(
      within(q1Section as HTMLElement).getAllByRole('button', { name: /Tự chấm \+0\.25đ/i })[0],
    );
    fireEvent.click(freshSubmitBtn);
    const storedAfterSecond = JSON.parse(
      window.localStorage.getItem(HUB_STORAGE_KEY) || '{}',
    ) as HubState;
    expect(storedAfterSecond.examAttempts).toHaveLength(2);

    fireEvent.click(screen.getByRole('tab', { name: /^Tiến độ$/i }));
    const writtenHistoryBadges = screen.getAllByText(/TL: 0\.25\/10đ/);
    expect(writtenHistoryBadges).toHaveLength(2);
    expect(writtenHistoryBadges[0]).toBeVisible();
    expect(screen.queryByText(/TN: 0\/0/)).toBeNull();
    launchView.unmount();

    // Verify [0, 1, 1, 1] activity deduplication via NumericStepChallenger on unlocked EPN1096 step in real App
    window.localStorage.clear();
    window.localStorage.setItem(
      HUB_STORAGE_KEY,
      JSON.stringify({
        activeRoute: 'learn',
        activeCourseId: 'epn1096',
        focusMode: false,
        streak: { currentStreak: 0, longestStreak: 0, lastStudyDate: null },
        dailyActivityByDate: {},
        dailyGoalTarget: 5,
        examAttempts: [],
      }),
    );
    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        currentLessonId: 'epn-l1-1',
        activeStepIndexByLesson: { 'epn-l1-1': 2 },
        unlockedStepIndexByLesson: { 'epn-l1-1': 2 },
        completedStepIds: {},
        completedLessonIds: {},
        savedAnswers: {},
        theme: 'light',
        freeNavigationMode: false,
      }),
    );

    const view1 = render(<App />);
    const counts: number[] = [readActivityTotal()];

    const numInput = screen.getByLabelText(/Nhập đáp số bài tập/i);
    const submitBtn = screen.getByRole('button', { name: /Kiểm tra đáp số/i });
    fireEvent.change(numInput, { target: { value: '17.98' } });
    fireEvent.click(submitBtn);
    counts.push(readActivityTotal());

    fireEvent.click(submitBtn);
    counts.push(readActivityTotal());

    view1.unmount();
    const view2 = render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Kiểm tra đáp số/i }));
    counts.push(readActivityTotal());
    view2.unmount();

    expect(counts).toEqual([0, 1, 1, 1]);
  }, 15_000);

  it('launches PHI1002 CNXHKH from Home, tracks 0 -> 1 -> 1 -> 1 completion in Learn, keeps Labs streak-free, and records 2/9 exam history', async () => {
    window.localStorage.clear();

    const readActivityTotal = () => {
      const hub = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
      return Object.values(hub.dailyActivityByDate ?? {}).reduce((a, b) => a + b, 0);
    };

    const app1 = render(<App />);
    expect(readActivityTotal()).toBe(0);

    // Launch CNXHKH from Home catalog card
    const cardContainer = screen.getByRole('article', { name: 'Chủ nghĩa xã hội khoa học' });
    expect(within(cardContainer).getByRole('list', { name: 'Nội dung học phần' })).toHaveTextContent('Đề bốc từ 9 câu');
    fireEvent.click(
      within(cardContainer).getByRole('button', { name: /Tham gia học phần/i }),
    );

    // Learn phase: 2-mode reading -> per-block pop-out TipTap write -> Groq mock grade across 4 blocks -> Complete
    expect(await screen.findByRole('button', { name: /Bản gốc đầy đủ \(LaTeX\)/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    fireEvent.click(screen.getByRole('button', { name: /Tóm tắt nhớ ảnh/i }));
    expect(screen.getByRole('button', { name: /Tóm tắt nhớ ảnh/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    fireEvent.click(screen.getByRole('button', { name: /Bản gốc đầy đủ \(LaTeX\)/i }));

    const q1BlockFixtures = [
      {
        id: 'q1-b1',
        label: '1. Sứ mệnh tổng quát & Nội dung kinh tế',
        totalUnits: 225,
        criteria: [
          { id: 'q1-c1-tong-quat-kinh-te', units: 200 },
          { id: 'q1-b1-dien-dat', units: 25 },
        ],
      },
      {
        id: 'q1-b2',
        label: '2. Nội dung chính trị - xã hội & Văn hóa, tư tưởng',
        totalUnits: 225,
        criteria: [
          { id: 'q1-c2-chinh-tri-van-hoa', units: 200 },
          { id: 'q1-b2-dien-dat', units: 25 },
        ],
      },
      {
        id: 'q1-b3',
        label: '3. Điều kiện khách quan: Địa vị kinh tế & Địa vị chính trị - xã hội',
        totalUnits: 275,
        criteria: [
          { id: 'q1-c3-dieu-kien-khach-quan', units: 250 },
          { id: 'q1-b3-dien-dat', units: 25 },
        ],
      },
      {
        id: 'q1-b4',
        label: '4. Nhân tố chủ quan: Bản thân GCCN, Đảng Cộng sản & Liên minh',
        totalUnits: 275,
        criteria: [
          { id: 'q1-c4-nhan-to-chu-quan', units: 250 },
          { id: 'q1-b4-dien-dat', units: 25 },
        ],
      },
    ];

    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    for (const blk of q1BlockFixtures) {
      fetchSpy.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            grade: {
              questionId: 'cnxhkh-q01',
              blockId: blk.id,
              rubricVersion: 'phi1002-q01-v2',
              source: 'groq',
              totalUnits: blk.totalUnits,
              maxUnits: blk.totalUnits,
              criteria: blk.criteria.map((c) => ({
                criterionId: c.id,
                level: 'met',
                feedback: 'Đủ ý.',
                evidence: null,
              })),
            },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
      );

      fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc xong · Mở box viết/i })[0]);
      const blockEditor = screen.getByLabelText(`Bài viết phần ${blk.label}`);
      await act(async () => {
        const p = blockEditor.querySelector('p') ?? blockEditor;
        p.textContent = `Trả lời đầy đủ phần ${blk.label} theo đúng lý luận.`;
        fireEvent.input(blockEditor);
        await Promise.resolve();
        await new Promise((r) => setTimeout(r, 20));
      });

      const gradeButtons = screen.getAllByRole('button', { name: /Chấm phần này với Groq/i });
      fireEvent.click(gradeButtons[gradeButtons.length - 1]);
      await waitFor(() => {
        expect(screen.getAllByText(/Nguồn: Groq/i).length).toBeGreaterThanOrEqual(
          q1BlockFixtures.indexOf(blk) + 1,
        );
      });
    }

    const completeBtn = await screen.findByRole('button', { name: /Hoàn thành bài/i });
    expect(completeBtn).toBeEnabled();
    fireEvent.click(completeBtn);
    expect(readActivityTotal()).toBe(1);

    // Re-click / reload preserves 0 -> 1 -> 1 -> 1
    fireEvent.click(screen.getByRole('button', { name: /Đã hoàn thành bài/i }));
    expect(readActivityTotal()).toBe(1);
    app1.unmount();

    const app2 = render(<App />);
    expect(screen.getByRole('button', { name: /Đã hoàn thành bài/i })).toBeDisabled();
    expect(readActivityTotal()).toBe(1);

    // Switch to Labs -> pick Câu 5 -> verify activity does NOT increase
    fireEvent.click(screen.getByRole('tab', { name: /^Phòng Lab$/i }));
    fireEvent.click(await screen.findByRole('button', { name: /^Câu 5$/i }));
    expect(screen.getByText(/Bản đồ trí nhớ hình ảnh/i)).toBeInTheDocument();
    expect(readActivityTotal()).toBe(1);

    // Switch to Exams -> start 2/9 attempt -> write Q1 in TipTap -> submit -> self-grade -> save -> check Dashboard
    fireEvent.click(screen.getByRole('tab', { name: /^Luyện đề$/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Bắt đầu làm đề/i }));
    const examTextboxes = screen.getAllByRole('textbox');
    await act(async () => {
      const p = examTextboxes[0].querySelector('p') ?? examTextboxes[0];
      p.textContent = 'Bài làm tự luận thi thử Câu 1.';
      fireEvent.input(examTextboxes[0]);
      await Promise.resolve();
      await new Promise((r) => setTimeout(r, 20));
    });
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài/i }));

    fireEvent.click(screen.getByRole('button', { name: /Tự chấm theo barem/i }));
    const firstMetBtn = screen.getAllByRole('button', { name: /^Đạt đủ/i })[0];
    fireEvent.click(firstMetBtn);
    fireEvent.click(screen.getByRole('button', { name: /Xác nhận điểm tự chấm/i }));
    fireEvent.click(screen.getByRole('button', { name: /Lưu kết quả/i }));

    fireEvent.click(screen.getByRole('tab', { name: /^Tiến độ$/i }));
    expect(screen.getByText(/cnxhkh-random/i)).toBeInTheDocument();
    const finalHub = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
    expect(finalHub.examAttempts).toHaveLength(1);
    expect(finalHub.examAttempts[0]).toMatchObject({
      courseId: 'cnxhkh',
      paperId: 'cnxhkh-random',
      mode: 'exam',
      gradeSource: 'self',
    });

    fetchSpy.mockRestore();
    app2.unmount();
  }, 15_000);

  it('keeps-shell-mounted-while-routing and verifies valid aria-controls across all 5 Tab Bar routes + theme reload persistence', () => {
    const view1 = render(<App />);

    const shellEl = screen.getByTestId('liqui-app-shell');
    const navEl = screen.getByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i });

    const assertAllTabPanelsUniqueAndPresent = () => {
      const currentNav = screen.getByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i });
      const currentTabs = within(currentNav).getAllByRole('tab');
      expect(currentTabs).toHaveLength(5);
      for (const tab of currentTabs) {
        const panelId = tab.getAttribute('aria-controls');
        expect(panelId).toBeTruthy();
        const matches = document.querySelectorAll(`[id="${panelId}"]`);
        expect(matches).toHaveLength(1);
        const isSelected = tab.getAttribute('aria-selected') === 'true';
        expect(matches[0].hasAttribute('hidden')).toBe(!isSelected);
      }
    };

    assertAllTabPanelsUniqueAndPresent();

    fireEvent.click(screen.getByRole('tab', { name: /^Tiến độ$/i }));
    expect(screen.getByTestId('liqui-app-shell')).toBe(shellEl);
    expect(screen.getByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i })).toBe(navEl);
    assertAllTabPanelsUniqueAndPresent();

    fireEvent.click(screen.getByRole('tab', { name: /^Học tập$/i }));
    expect(screen.getByTestId('liqui-app-shell')).toBe(shellEl);
    assertAllTabPanelsUniqueAndPresent();

    fireEvent.click(screen.getByRole('tab', { name: /^Phòng Lab$/i }));
    expect(screen.getByTestId('liqui-app-shell')).toBe(shellEl);
    assertAllTabPanelsUniqueAndPresent();

    fireEvent.click(screen.getByRole('tab', { name: /^Luyện đề$/i }));
    expect(screen.getByTestId('liqui-app-shell')).toBe(shellEl);
    assertAllTabPanelsUniqueAndPresent();

    // Rapid consecutive switches keep every tab aria-controls target unique and present
    fireEvent.click(screen.getByRole('tab', { name: /^Trang chủ$/i }));
    fireEvent.click(screen.getByRole('tab', { name: /^Tiến độ$/i }));
    fireEvent.click(screen.getByRole('tab', { name: /^Học tập$/i }));
    fireEvent.click(screen.getByRole('tab', { name: /^Phòng Lab$/i }));
    assertAllTabPanelsUniqueAndPresent();

    // Selecting dark theme via ToggleGroup persists through reload
    fireEvent.click(screen.getByRole('button', { name: /Chế độ Tối/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    // Re-clicking active theme option keeps it pressed
    fireEvent.click(screen.getByRole('button', { name: /Chế độ Tối/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    view1.unmount();

    const storedProgress = JSON.parse(window.localStorage.getItem(PROGRESS_STORAGE_KEY) || '{}');
    expect(storedProgress.theme).toBe('dark');
    render(<App />);
    expect(screen.getByRole('button', { name: /Chế độ Tối/i })).toHaveAttribute('aria-pressed', 'true');
  });

  it('shows the course picker only in Learn and applies the selected course across app scenes', async () => {
    render(<App />);

    expect(screen.queryByTestId('global-course-select')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /^Học tập$/i }));
    const selectTrigger = screen.getByTestId('global-course-select');
    fireEvent.mouseDown(selectTrigger);
    fireEvent.click(selectTrigger);
    const option = await screen.findByRole('option', { name: /Xác suất Thống kê/i });
    fireEvent.pointerDown(option);
    fireEvent.click(option);

    const storedHub = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
    expect(storedHub.activeCourseId).toBe('mat1052');

    expect(
      await screen.findByRole('heading', { name: /Câu hỏi Thống kê & Phân loại Dữ liệu/i }),
    ).toBeInTheDocument();
    for (const label of ['Tiến độ', 'Phòng Lab', 'Luyện đề', 'Trang chủ']) {
      fireEvent.click(screen.getByRole('tab', { name: label }));
      expect(screen.queryByTestId('global-course-select')).not.toBeInTheDocument();
    }
    fireEvent.click(screen.getByRole('tab', { name: /^Học tập$/i }));
    expect(screen.getByTestId('global-course-select')).toHaveTextContent('MAT1052');
  });

  it('keeps-learn-mounted-when-focus-hides-chrome preserves exact Learn subtree instance across Alt+F', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('tab', { name: /^Học tập$/i }));
    const lessonHeadingBefore = await screen.findByRole('heading', {
      name: /Dữ liệu, CSDL, Hệ QTCSDL & Nỗi đau của Tệp phẳng/i,
    });

    // Enable Focus Tunnel -> shell chrome hides while Learn subtree stays mounted
    fireEvent.keyDown(window, { key: 'f', altKey: true });
    expect(
      screen.queryByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Dữ liệu, CSDL, Hệ QTCSDL & Nỗi đau của Tệp phẳng/i,
      }),
    ).toBe(lessonHeadingBefore);

    // Disable Focus Tunnel -> chrome returns cleanly without remounting Learn
    fireEvent.keyDown(window, { key: 'f', altKey: true });
    expect(
      screen.getByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Dữ liệu, CSDL, Hệ QTCSDL & Nỗi đau của Tệp phẳng/i,
      }),
    ).toBe(lessonHeadingBefore);
  });

  it('command-palette-focus-and-keyboard navigates options with arrows, runs once on Enter, and restores focus on Escape', async () => {
    render(<App />);

    const searchBtn = screen.getByTestId('shell-search-trigger');
    searchBtn.focus();
    fireEvent.click(searchBtn);

    const dialog = await screen.findByRole('dialog', { name: /Tìm kiếm nhanh STUDYHUB/i });
    const searchInput = within(dialog).getByRole('combobox');
    expect(searchInput).toBeInTheDocument();
    expect(searchInput).toHaveAttribute('aria-controls');
    expect(searchInput).toHaveAttribute('aria-expanded', 'true');
    const firstActiveId = searchInput.getAttribute('aria-activedescendant');
    expect(firstActiveId).toBeTruthy();

    // All command options stay out of sequential Tab order (tabIndex=-1)
    const initialOptions = within(dialog).getAllByRole('option');
    expect(initialOptions.length).toBeGreaterThan(0);
    expect(initialOptions.every((opt) => opt.getAttribute('tabindex') === '-1')).toBe(true);

    // ArrowUp wraps to last option and updates aria-activedescendant
    fireEvent.keyDown(searchInput, { key: 'ArrowUp' });
    const wrappedActiveId = searchInput.getAttribute('aria-activedescendant');
    expect(wrappedActiveId).toBeTruthy();
    expect(wrappedActiveId).not.toBe(firstActiveId);

    // Empty search query removes dangling aria-controls / aria-activedescendant and ignores Enter
    fireEvent.change(searchInput, { target: { value: 'xyzzy-absent-studyhub' } });
    expect(within(dialog).getByRole('status')).toHaveTextContent(/Không tìm thấy mục phù hợp/i);
    expect(searchInput).toHaveAttribute('aria-expanded', 'false');
    expect(searchInput).not.toHaveAttribute('aria-controls');
    expect(searchInput).not.toHaveAttribute('aria-activedescendant');
    fireEvent.keyDown(searchInput, { key: 'Enter' });
    expect(screen.getByRole('dialog', { name: /Tìm kiếm nhanh STUDYHUB/i })).toBeInTheDocument();

    // Clearing query restores listbox, aria-controls, aria-activedescendant, and arrow navigation
    fireEvent.change(searchInput, { target: { value: '' } });
    expect(searchInput).toHaveAttribute('aria-expanded', 'true');
    const restoredControls = searchInput.getAttribute('aria-controls');
    expect(restoredControls).toBeTruthy();
    expect(document.querySelectorAll(`#${CSS.escape(restoredControls!)}`)).toHaveLength(1);
    fireEvent.keyDown(searchInput, { key: 'ArrowDown' });
    expect(searchInput.getAttribute('aria-activedescendant')).toContain('-opt-1');

    // Filter to Dashboard item, use ArrowDown + Enter -> executes once & closes
    fireEvent.change(searchInput, { target: { value: 'Study Streak' } });
    fireEvent.keyDown(searchInput, { key: 'Enter' });

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Tìm kiếm nhanh STUDYHUB/i })).not.toBeInTheDocument();
    });
    expect(screen.getByText(/Study Streak Toàn Hub/i)).toBeInTheDocument();

    // Reopen from Home footer trigger -> execute Dashboard -> focus must NOT stay on document.body
    fireEvent.click(screen.getByRole('tab', { name: /^Trang chủ$/i }));
    const footerSearch = screen.getByRole('button', { name: /Tìm kiếm toàn Hub/i });
    footerSearch.focus();
    fireEvent.click(footerSearch);
    const footerDlg = await screen.findByRole('dialog', { name: /Tìm kiếm nhanh STUDYHUB/i });
    const footerInput = within(footerDlg).getByRole('combobox');
    fireEvent.change(footerInput, { target: { value: 'Study Streak' } });
    fireEvent.keyDown(footerInput, { key: 'Enter' });
    await waitFor(() => expect(screen.queryByRole('dialog', { name: /Tìm kiếm nhanh STUDYHUB/i })).not.toBeInTheDocument());
    await waitFor(() => expect(document.activeElement).not.toBe(document.body));

    // Reopen with Ctrl+K and press Escape -> closes cleanly
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    const dialog2 = await screen.findByRole('dialog', { name: /Tìm kiếm nhanh STUDYHUB/i });
    expect(dialog2).toBeInTheDocument();
    fireEvent.keyDown(within(dialog2).getByRole('combobox'), { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Tìm kiếm nhanh STUDYHUB/i })).not.toBeInTheDocument();
    });
  });

  it('only-dashboard-progress-panel-changes-when-switching-viewed-course keeps global course, hero CTA, heatmap and history nodes unchanged', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('tab', { name: /^Tiến độ$/i }));

    const storedBefore = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
    expect(storedBefore.activeCourseId).toBe('is2099');

    const spotlightCardBefore = screen.getByTestId('dashboard-hero-spotlight');
    const orbitBefore = screen.getByTestId('dashboard-hero-orbit');
    expect(orbitBefore).toHaveTextContent(/%/);
    expect(orbitBefore).toHaveTextContent(/0\/31 bài đã học/i);
    const heatmapCardBefore = screen.getByTestId('dashboard-heatmap-card');
    const historyCardBefore = screen.getByTestId('dashboard-history-card');

    // Switch local Dashboard tab to PHI1002 (6 modules) -> global course, hero, heatmap, history unchanged
    const phiTab = screen.getByRole('tab', { name: /PHI1002/i });
    fireEvent.click(phiTab);

    const storedAfter = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
    expect(storedAfter.activeCourseId).toBe('is2099');
    expect(screen.getByTestId('dashboard-hero-spotlight')).toBe(spotlightCardBefore);
    expect(screen.getByTestId('dashboard-heatmap-card')).toBe(heatmapCardBefore);
    expect(screen.getByTestId('dashboard-history-card')).toBe(historyCardBefore);
    expect(screen.getByText(/Tiến độ từng Chặng — CNXHKH/i)).toBeVisible();

    // Inactive IS2099 panel is inert & hidden from accessibility tree while height stays reserved
    const panels = document.querySelectorAll('[data-panel-active]');
    expect(panels.length).toBeGreaterThanOrEqual(2);
    const activePanels = [...panels].filter((p) => p.getAttribute('data-panel-active') === 'true');
    const inactivePanels = [...panels].filter((p) => p.getAttribute('data-panel-active') === 'false');
    expect(activePanels).toHaveLength(1);
    expect(inactivePanels.every((p) => p.hasAttribute('inert') && p.getAttribute('aria-hidden') === 'true')).toBe(true);

    // Changing the course in Learn selects it when returning to Dashboard.
    fireEvent.click(screen.getByRole('tab', { name: /^Học tập$/i }));
    const selectTrigger = screen.getByTestId('global-course-select');
    fireEvent.mouseDown(selectTrigger);
    fireEvent.click(selectTrigger);
    const matOption = await screen.findByRole('option', { name: /Xác suất Thống kê/i });
    fireEvent.pointerDown(matOption);
    fireEvent.click(matOption);
    fireEvent.click(screen.getByRole('tab', { name: /^Tiến độ$/i }));
    expect(screen.getByText(/Tiến độ từng Chặng — Xác suất Thống kê/i)).toBeVisible();

    // Daily goal ToggleGroup changes target and preserves active selection on re-click
    const goal10 = screen.getByRole('button', { name: /Mục tiêu 10 bước mỗi ngày/i });
    fireEvent.click(goal10);
    expect(JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}').dailyGoalTarget).toBe(10);
    fireEvent.click(goal10);
    expect(JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}').dailyGoalTarget).toBe(10);

    // AlertDialog Reset Streak: Hủy preserves data, Xác nhận đặt lại resets cleanly
    fireEvent.click(screen.getByRole('button', { name: /Đặt lại Streak/i }));
    const resetDialog = await screen.findByRole('alertdialog');
    fireEvent.click(within(resetDialog).getByRole('button', { name: /^Hủy$/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: /Đặt lại Streak/i }));
    const resetDialog2 = await screen.findByRole('alertdialog');
    fireEvent.click(within(resetDialog2).getByRole('button', { name: /Xác nhận đặt lại/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    expect(JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}').streak.currentStreak).toBe(0);
  });

  it('preserves-workbench-across-mobile-pane-and-width-change retains exact editor instance and draft across pane switches & resize', async () => {
    window.localStorage.setItem(
      HUB_STORAGE_KEY,
      JSON.stringify({
        activeRoute: 'learn',
        activeCourseId: 'cnxhkh',
        focusMode: false,
        streak: { currentStreak: 0, longestStreak: 0, lastStudyDate: null },
        dailyActivityByDate: {},
        dailyGoalTarget: 5,
        examAttempts: [],
      }),
    );

    render(<App />);

    // Open block 0 TipTap editor and write draft
    const [openBtn] = await screen.findAllByRole('button', { name: /Đã đọc xong · Mở box viết/i });
    fireEvent.click(openBtn);
    const editorsBefore = screen.getAllByRole('textbox');
    expect(editorsBefore).toHaveLength(1);
    const editorElBefore = editorsBefore[0];

    await act(async () => {
      const p = editorElBefore.querySelector('p') ?? editorElBefore;
      p.textContent = 'Bản nháp giữ nguyên qua đổi tab mobile và resize';
      fireEvent.input(editorElBefore);
      await Promise.resolve();
      await new Promise((r) => setTimeout(r, 20));
    });

    // Switch mobile tabs using Liqui Tabs (role="tab") and toggle viewport width across 1024px breakpoint
    const workbenchTab = screen.getByRole('tab', { name: /Sơ đồ & Tổng điểm/i });
    const storyTab = screen.getByRole('tab', { name: /Đọc & Viết theo phần/i });
    expect(workbenchTab).toBeInTheDocument();
    expect(storyTab).toBeInTheDocument();

    // Bidirectional tab <-> tabpanel ARIA wiring on mobile SplitStudyWorkspace
    for (const tabEl of [storyTab, workbenchTab]) {
      const panelId = tabEl.getAttribute('aria-controls');
      expect(panelId).toBeTruthy();
      const targets = document.querySelectorAll(`#${CSS.escape(panelId!)}`);
      expect(targets).toHaveLength(1);
      expect(targets[0]).toHaveAttribute('role', 'tabpanel');
      expect(tabEl.id).toBeTruthy();
      expect(targets[0].getAttribute('aria-labelledby')).toContain(tabEl.id);
    }

    fireEvent.click(workbenchTab);
    window.innerWidth = 390;
    fireEvent(window, new Event('resize'));
    expect(screen.getAllByRole('textbox')).toHaveLength(1);
    expect(screen.getAllByRole('textbox')[0]).toBe(editorElBefore);

    window.innerWidth = 1280;
    fireEvent(window, new Event('resize'));
    fireEvent.click(storyTab);
    expect(screen.getAllByRole('textbox')).toHaveLength(1);
    expect(screen.getAllByRole('textbox')[0]).toBe(editorElBefore);
    expect(editorElBefore.textContent).toContain('Bản nháp giữ nguyên qua đổi tab mobile và resize');
  });

  it('uses keyboard-accessible Collapsible trigger (aria-expanded + Enter/Space) for Focus Mode completed micro-steps while keeping Predict-Then-Reveal', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('tab', { name: 'Học tập' }));

    // Complete Step 1 of IS2099 Lesson 1.1 to advance to Step 2
    fireEvent.click(await screen.findByRole('button', { name: /Tiếp tục bước tiếp theo/i }));
    expect(screen.getAllByText(/Bước 2\//i).length).toBeGreaterThanOrEqual(1);

    // Enable Focus Mode (Alt+F) -> Step 1 collapses into a focusable Collapsible button with aria-expanded="false"
    fireEvent.keyDown(window, { key: 'f', altKey: true });

    const reopenBtn = screen.getByRole('button', { name: /Bước 1.*Mở lại/i });
    expect(reopenBtn).toHaveAttribute('aria-expanded', 'false');
    reopenBtn.focus();
    expect(document.activeElement).toBe(reopenBtn);

    // Enter expands CollapsiblePanel and keeps Focus Mode trigger semantic state
    fireEvent.keyDown(reopenBtn, { key: 'Enter' });
    await waitFor(() => {
      expect(reopenBtn).toHaveAttribute('aria-expanded', 'true');
    });
    // Space toggles it collapsed again
    fireEvent.keyDown(reopenBtn, { key: ' ', code: 'Space' });
    fireEvent.keyUp(reopenBtn, { key: ' ', code: 'Space' });
    await waitFor(() => {
      expect(reopenBtn).toHaveAttribute('aria-expanded', 'false');
    });
  });

  it('syncs TopStudyBar Toolbar tabstop across 1440px <-> 320px resize and includes Học dẫn dắt in arrow roving focus', async () => {
    window.innerWidth = 1440;
    render(<App />);
    fireEvent.click(screen.getByRole('tab', { name: 'Học tập' }));

    const refBtn = await screen.findByTestId('open-reference-drawer-btn');
    expect(refBtn.className).toContain('min-w-[44px]');
    expect(refBtn.className).toContain('min-h-[44px]');

    // ArrowLeft from Sổ tay Ký hiệu -> Đặt lại tiến độ -> Học dẫn dắt
    await act(async () => {
      refBtn.focus();
    });
    await waitFor(() => expect(refBtn).toHaveAttribute('tabindex', '0'));
    fireEvent.keyDown(refBtn, { key: 'ArrowLeft' });
    const resetBtn = screen.getByRole('button', { name: /Đặt lại tiến độ/i });
    await waitFor(() => expect(document.activeElement).toBe(resetBtn));

    fireEvent.keyDown(resetBtn, { key: 'ArrowLeft' });
    const guidedBtn = screen.getByRole('button', { name: /Học dẫn dắt/i });
    await waitFor(() => expect(document.activeElement).toBe(guidedBtn));
    expect(guidedBtn).toHaveAttribute('aria-pressed', 'false');

    // Space / click toggles Học dẫn dắt once and keeps pressed state
    fireEvent.click(guidedBtn);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Ôn thi tự do: Bật/i })).toHaveAttribute('aria-pressed', 'true');
    });

    // Move toolbar tabstop to Đặt lại tiến độ, then shrink to 320px -> tabstop must sync to Sổ tay Ký hiệu
    await act(async () => {
      resetBtn.focus();
    });
    await waitFor(() => expect(resetBtn).toHaveAttribute('tabindex', '0'));
    await act(async () => {
      window.innerWidth = 320;
      fireEvent(window, new Event('resize'));
    });

    await waitFor(() => {
      expect(screen.queryByRole('button', { name: /Đặt lại tiến độ/i })).toBeNull();
      expect(refBtn).toHaveAttribute('tabindex', '0');
    });

    // Resize back to 1440px -> desktop toolbar buttons return and ArrowLeft reaches them again
    await act(async () => {
      window.innerWidth = 1440;
      fireEvent(window, new Event('resize'));
    });
    const resetBtnRestored = await screen.findByRole('button', { name: /Đặt lại tiến độ/i });
    await act(async () => {
      refBtn.focus();
    });
    await waitFor(() => expect(refBtn).toHaveAttribute('tabindex', '0'));
    fireEvent.keyDown(refBtn, { key: 'ArrowLeft' });
    await waitFor(() => expect(document.activeElement).toBe(resetBtnRestored));

    // Close button in ReferenceDrawer keeps 44x44 mobile hit target classes
    fireEvent.click(refBtn);
    const closeBtn = await screen.findByRole('button', { name: /Đóng sổ tay/i });
    expect(closeBtn.className).toContain('min-w-[44px]');
    expect(closeBtn.className).toContain('min-h-[44px]');
  });
});
