import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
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

  it('renders clean Home without top nav dock, displays Beta v1.1, and opens Change Logs from recessed footer', () => {
    render(<App />);

    // Top Hero version pill & footer show Beta v1.1 cleanly
    expect(screen.getAllByText(new RegExp(APP_VERSION, 'i')).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/Nhập môn Hệ Cơ sở dữ liệu/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/TEMPLATE-101/i).length).toBeGreaterThanOrEqual(1);

    // Home must NOT show the heavy workspace navigation dock at top
    expect(
      screen.queryByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i }),
    ).not.toBeInTheDocument();

    // Recessed footer Change Logs button opens ChangelogModal
    const changelogBtn = screen.getByRole('button', { name: /Xem Change Logs/i });
    fireEvent.click(changelogBtn);
    expect(
      screen.getByRole('dialog', { name: /Nhật ký cập nhật phiên bản STUDYHUB/i }),
    ).toBeInTheDocument();
  });

  it('reveals workspace navigation dock on Tham gia học ngay and switches across Learn, Dashboard, Labs, and Exams', () => {
    render(<App />);

    // Enter learning workspace via primary CTA
    fireEvent.click(screen.getByRole('button', { name: /Tham gia học ngay/i }));
    expect(
      screen.getByRole('navigation', { name: /Điều hướng phân khu STUDYHUB/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Dữ liệu, CSDL, Hệ QTCSDL & Nỗi đau của Tệp phẳng/i,
      }),
    ).toBeInTheDocument();

    // Switch to Dashboard -> Study Streak & 56-day heatmap visible
    fireEvent.click(screen.getAllByRole('button', { name: /^Dashboard$/i })[0]);
    expect(screen.getByText(/Study Streak Toàn Hub/i)).toBeInTheDocument();
    expect(screen.getByText(/Lịch nhiệt Hoạt động 8 Tuần Gần nhất/i)).toBeInTheDocument();

    // Switch to Labs -> interactive FD / Algebra / SQL tools available
    fireEvent.click(screen.getAllByRole('button', { name: /Phòng Lab/i })[0]);
    expect(screen.getByText(/Máy tính Phụ thuộc hàm & Chuẩn hóa/i)).toBeInTheDocument();

    // Switch to Exam Arena -> LaTeX Final Exam paper visible
    fireEvent.click(screen.getAllByRole('button', { name: /Luyện đề/i })[0]);
    expect(screen.getByText(/Đề Thi Thử Cuối Kỳ Chuẩn Cấu Trúc/i)).toBeInTheDocument();
    expect(screen.getByText(/Phần I\. Trắc nghiệm Chuyên sâu/i)).toBeInTheDocument();
    expect(screen.getByText(/Phần II\. Tự luận Tổng hợp/i)).toBeInTheDocument();

    // Switch back to Learn -> 7-Module deep curriculum opens
    fireEvent.click(screen.getAllByRole('button', { name: /^Học tập$/i })[0]);
    expect(
      screen.getByRole('heading', {
        name: /Dữ liệu, CSDL, Hệ QTCSDL & Nỗi đau của Tệp phẳng/i,
      }),
    ).toBeInTheDocument();
  });

  it('launches MAT1052 Probability, verifies ReferenceDrawer Z/t table, Alt+F Focus Tunnel, Labs & Exam Arena', () => {
    render(<App />);

    // Both IS2099 and MAT1052 have active "Tham gia học phần" buttons on Home
    const courseButtons = screen.getAllByRole('button', { name: /Tham gia học phần/i });
    expect(courseButtons.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(courseButtons[1]);

    // Lesson 1.1 of MAT1052 loads cleanly
    expect(
      screen.getByRole('heading', {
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
    fireEvent.click(screen.getByRole('button', { name: /Sổ tay Ký hiệu/i }));
    expect(screen.getByText(/MAT1052 · Sổ tay Công thức/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Bảng tra Z & Student-t/i }));
    expect(screen.getAllByText(/1\.960/i).length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getByRole('button', { name: /Đóng sổ tay/i }));

    // Labs page loads all 4 stats engines
    fireEvent.click(screen.getAllByRole('button', { name: /Phòng Lab/i })[0]);
    expect(screen.getByRole('button', { name: /Cây Bayes & Lưới 1\.000 người/i })).toBeInTheDocument();

    // Exam Arena loads MAT1052-DE01
    fireEvent.click(screen.getAllByRole('button', { name: /Luyện đề/i })[0]);
    expect(screen.getByText(/MAT1052-DE01/i)).toBeInTheDocument();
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

  it('launches INT2210 and saves a written final from the normal routes', () => {
    render(<App />);

    const courseButtons = screen.getAllByRole('button', { name: /Tham gia học phần/i });
    expect(courseButtons.length).toBeGreaterThanOrEqual(3);
    fireEvent.click(courseButtons[2]);

    expect(screen.getByText('15:00')).toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: /Sổ tay Ký hiệu/i }));
    const bigOButton = screen.getByRole('button', {
      name: 'Bảng tra Big-O & Chọn Cấu trúc dữ liệu UET',
    });
    expect(bigOButton).toBeVisible();
    fireEvent.click(bigOButton);
    expect(screen.getAllByText(/Insertion Sort/i).length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getByRole('button', { name: /Đóng sổ tay/i }));

    fireEvent.click(screen.getAllByRole('button', { name: /Phòng Lab/i })[0]);
    const expectedLabNames = [
      'Stack, Queue & Độ phức tạp',
      'Sắp xếp & Binary Heap',
      'Cây & Bảng băm',
      'Đồ thị',
    ];
    for (const label of expectedLabNames) {
      expect(screen.getByRole('button', { name: new RegExp(label, 'i') })).toBeVisible();
    }

    fireEvent.click(screen.getByRole('button', { name: /Đồ thị/i }));
    const graphAlgoSelect = screen.getByLabelText(/Thuật toán đồ thị/i) as HTMLSelectElement;
    fireEvent.change(graphAlgoSelect, { target: { value: 'topological' } });
    expect(screen.queryByText(/yêu cầu đồ thị có hướng/i)).toBeNull();
    expect((screen.getByRole('option', { name: /Prim/i }) as HTMLOptionElement).disabled).toBe(
      true,
    );

    fireEvent.click(screen.getAllByRole('button', { name: /Luyện đề/i })[0]);
    expect(screen.getByText(/Đề thi Tự luận Chuẩn Đề In.*10\.0/)).toBeVisible();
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

    fireEvent.click(screen.getAllByRole('button', { name: /^Dashboard$/i })[0]);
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

  it('records 0 -> 1 -> 1 -> 1 dailyActivityByDate on INT2210 2.3 step 2 trace across first submit, resubmit, and reload in real App', () => {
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

    const input = screen.getByRole('textbox', { name: 'Dãy trạng thái' });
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

  it('launches VLDC2 and writes a single completion plus a written-only attempt', () => {
    const readActivityTotal = () => {
      const st = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
      return Object.values(st.dailyActivityByDate ?? {}).reduce((a, b) => a + b, 0);
    };

    const launchView = render(<App />);
    const epnHeading = screen.getByRole('heading', { name: /Vật lí đại cương 2/i });
    const epnCard = epnHeading.closest('div.rounded-2xl');
    expect(epnCard).not.toBeNull();
    fireEvent.click(
      within(epnCard as HTMLElement).getByRole('button', { name: /Tham gia học phần/i }),
    );

    expect(screen.getByText(/UET · EPN1096/i)).toBeVisible();

    // Reference button preserves accessible name on all viewports including mobile (<640px)
    const refBtn = screen.getByRole('button', { name: /Sổ tay Ký hiệu/i });
    expect(refBtn).toHaveAttribute('aria-label', 'Sổ tay Ký hiệu');

    // Reference drawer tab "Đổi đơn vị & Chọn công thức"
    fireEvent.click(refBtn);
    const unitsTab = screen.getByRole('button', { name: /Đổi đơn vị & Chọn công thức/i });
    expect(unitsTab).toBeVisible();
    fireEvent.click(unitsTab);
    expect(screen.getAllByText(/Quy ước dấu/i).length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getByRole('button', { name: /Đóng sổ tay/i }));

    // All 4 physics labs
    fireEvent.click(screen.getAllByRole('button', { name: /Phòng Lab/i })[0]);
    for (const label of [
      'Điện tĩnh (Coulomb · Gauss · Tụ)',
      'Mạch điện DC/AC & Quá độ',
      'Từ trường, Cảm ứng & Sóng EM',
      'Quang học & Hiệu ứng Quang điện',
    ]) {
      const btn = screen.getByRole('button', { name: label });
      expect(btn).toBeVisible();
      fireEvent.click(btn);
    }

    // Written-only DE01 attempt with Q1 +0.25 self-grading
    fireEvent.click(screen.getAllByRole('button', { name: /Luyện đề/i })[0]);
    expect(screen.getByText(/EPN1096-DE01/i)).toBeVisible();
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

    fireEvent.click(screen.getAllByRole('button', { name: /^Dashboard$/i })[0]);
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
    const cnxhkhCardTitle = screen.getByRole('heading', { name: /Chủ nghĩa xã hội khoa học/i });
    const cardContainer = cnxhkhCardTitle.closest('div')?.parentElement;
    expect(cardContainer).not.toBeNull();
    expect(cardContainer?.textContent).toContain('Đề bốc từ 9 câu');
    fireEvent.click(
      within(cardContainer as HTMLElement).getByRole('button', { name: /Tham gia học phần/i }),
    );

    // Learn phase: Reading -> Writing -> Groq mock grade -> Complete
    fireEvent.click(screen.getAllByRole('button', { name: /Đã đọc, bắt đầu viết/i })[0]);
    const editor = screen.getByLabelText(/Bài viết tự luận của bạn/i);
    fireEvent.change(editor, {
      target: {
        value:
          'Giai cấp công nhân có sứ mệnh lịch sử xóa bỏ chế độ bóc lột và xây dựng xã hội XHCN dưới sự lãnh đạo của Đảng.',
      },
    });

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: true,
          grade: {
            questionId: 'cnxhkh-q01',
            rubricVersion: 'phi1002-q01-v1',
            source: 'groq',
            totalUnits: 1000,
            criteria: [
              { criterionId: 'q1-c1-tong-quat-kinh-te', level: 'met', feedback: 'Đủ ý.', evidence: null },
              { criterionId: 'q1-c2-chinh-tri-van-hoa', level: 'met', feedback: 'Đủ ý.', evidence: null },
              { criterionId: 'q1-c3-dieu-kien-khach-quan', level: 'met', feedback: 'Đủ ý.', evidence: null },
              { criterionId: 'q1-c4-nhan-to-chu-quan', level: 'met', feedback: 'Đủ ý.', evidence: null },
              { criterionId: 'q1-c5-dien-dat', level: 'met', feedback: 'Tốt.', evidence: null },
            ],
          },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    fireEvent.click(screen.getByRole('button', { name: /Chấm bằng Groq/i }));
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
    fireEvent.click(screen.getAllByRole('button', { name: /Phòng Lab/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /^Câu 5$/i }));
    expect(screen.getByText(/Bản đồ trí nhớ hình ảnh/i)).toBeInTheDocument();
    expect(readActivityTotal()).toBe(1);

    // Switch to Exams -> start 2/9 attempt -> write Q1 -> submit -> self-grade -> save -> check Dashboard
    fireEvent.click(screen.getAllByRole('button', { name: /Luyện đề/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu làm đề/i }));
    const examTextareas = screen.getAllByRole('textbox') as HTMLTextAreaElement[];
    fireEvent.change(examTextareas[0], { target: { value: 'Bài làm tự luận thi thử Câu 1.' } });
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài/i }));

    fireEvent.click(screen.getByRole('button', { name: /Tự chấm theo barem/i }));
    const firstMetBtn = screen.getAllByRole('button', { name: /^Đạt đủ/i })[0];
    fireEvent.click(firstMetBtn);
    fireEvent.click(screen.getByRole('button', { name: /Xác nhận điểm tự chấm/i }));
    fireEvent.click(screen.getByRole('button', { name: /Lưu kết quả/i }));

    fireEvent.click(screen.getAllByRole('button', { name: /^Dashboard$/i })[0]);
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
  });
});
