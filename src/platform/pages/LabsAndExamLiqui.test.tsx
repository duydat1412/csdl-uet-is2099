import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import React, { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CNXHKH_COURSE } from '../../courses/cnxhkh';
import { EPN1096_COURSE } from '../../courses/epn1096-physics2';
import { IS2099_COURSE } from '../../courses/is2099-database';
import { ProgressProvider } from '../../store/progressStore';
import { HUB_STORAGE_KEY, HubProvider, HubState } from '../store/hubStore';
import { DashboardPage } from './DashboardPage';
import { ExamArenaPage } from './ExamArenaPage';
import { LabsPage } from './LabsPage';

async function typeIntoTipTap(textbox: HTMLElement, text: string) {
  await act(async () => {
    const p = textbox.querySelector('p') ?? textbox;
    p.textContent = text;
    fireEvent.input(textbox);
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 20));
  });
}

async function pickLiquiSelectOption(trigger: HTMLElement, optionPattern: RegExp) {
  fireEvent.click(trigger);
  const option = await screen.findByRole('option', { name: optionPattern });
  fireEvent.pointerDown(option);
  fireEvent.click(option);
  await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
}

describe('Task 5 · Liqui Labs, Static Exam & Essay Exam', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('keeps-lab-preset-and-empty-numeric-input switches lab via Liqui Select, preserves preset, and allows empty/negative numeric typing', async () => {
    render(<LabsPage course={EPN1096_COURSE} onGoLearn={() => {}} />);

    const labSelect = screen.getByRole('combobox', { name: /Chọn phòng Lab/i });
    expect(labSelect).toBeInTheDocument();

    await pickLiquiSelectOption(labSelect, /Mạch điện DC\/AC & Quá độ/i);
    expect(screen.getByRole('heading', { name: /Mạch điện DC\/AC & Quá độ/i })).toBeVisible();

    const eRightInput = screen.getByLabelText(/E_phải \(V\)/i) as HTMLInputElement;
    fireEvent.change(eRightInput, { target: { value: '' } });
    expect(eRightInput.value).toBe('');
    fireEvent.change(eRightInput, { target: { value: '-' } });
    expect(eRightInput.value).toBe('-');
    fireEvent.change(eRightInput, { target: { value: '-4' } });
    expect(eRightInput.value).toBe('-4');

    expect(screen.getAllByText(/1\.625 A/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/-0\.125 A/).length).toBeGreaterThanOrEqual(1);
  });

  it('cancels-paper-switch-without-resetting-writing-or-timer keeps active draft/MCQ/running timer on Hủy, resets on Confirm, and locks MCQ after submit', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(new Date('2026-12-01T10:00:00Z'));

    render(
      <HubProvider defaultCourseId={IS2099_COURSE.id}>
        <ExamArenaPage course={IS2099_COURSE} onGoLearn={() => {}} />
      </HubProvider>,
    );

    expect(screen.getByText(/ĐỀ MẪU 01/i)).toBeVisible();

    // Start countdown timer and advance 3 seconds
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu bấm giờ/i }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3000);
    });
    expect(screen.getByText('89:57')).toBeVisible();

    // Pick an MCQ option (via RadioGroup) and write a draft in the first written subpart
    const firstQuestionGroup = screen.getAllByRole('radiogroup')[0];
    const firstMcqOption = within(firstQuestionGroup).getAllByRole('radio')[0];
    fireEvent.click(firstMcqOption);
    expect(firstMcqOption).toHaveAttribute('aria-checked', 'true');

    const firstDraftBox = screen.getAllByPlaceholderText(/Nháp lời giải hoặc ghi chú/i)[0] as HTMLTextAreaElement;
    fireEvent.change(firstDraftBox, { target: { value: 'Nháp giữ lại khi hủy đổi đề' } });
    expect(firstDraftBox.value).toBe('Nháp giữ lại khi hủy đổi đề');

    // Attempt to switch paper to ĐỀ MẪU 02 -> AlertDialog must appear
    const paperSelect = screen.getByRole('combobox', { name: /Chọn đề thi/i });
    await pickLiquiSelectOption(paperSelect, /ĐỀ MẪU 02/i);

    const confirmDialog = await screen.findByRole('alertdialog');
    expect(within(confirmDialog).getByText(/Đổi sang đề khác/i)).toBeVisible();

    // Click Hủy -> paper remains ĐỀ MẪU 01, draft & MCQ kept, timer STILL running
    fireEvent.click(within(confirmDialog).getByRole('button', { name: /^Hủy$/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());

    expect(paperSelect).toHaveTextContent(/ĐỀ MẪU 01/i);
    expect(firstDraftBox.value).toBe('Nháp giữ lại khi hủy đổi đề');
    expect(firstMcqOption).toHaveAttribute('aria-checked', 'true');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(screen.getByText('89:56')).toBeVisible();

    // Switch to ĐỀ MẪU 02 again and confirm -> resets session to ĐỀ MẪU 02 and returns focus to Select
    await pickLiquiSelectOption(paperSelect, /ĐỀ MẪU 02/i);
    const confirmDialog2 = await screen.findByRole('alertdialog');
    fireEvent.click(within(confirmDialog2).getByRole('button', { name: /Xác nhận đổi đề/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());

    await waitFor(() => {
      expect(document.activeElement).toBe(paperSelect);
    });
    expect(paperSelect).toHaveTextContent(/ĐỀ MẪU 02/i);
    expect(screen.getByText('60:00')).toBeVisible();
    expect((screen.getAllByPlaceholderText(/Nháp lời giải hoặc ghi chú/i)[0] as HTMLTextAreaElement).value).toBe('');

    // Select an MCQ answer on ĐỀ MẪU 02 and submit -> MCQ options become locked
    const de02FirstGroup = screen.getAllByRole('radiogroup')[0];
    const de02Option = within(de02FirstGroup).getAllByRole('radio')[1];
    fireEvent.click(de02Option);
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài & Lưu kết quả/i }));

    expect(de02Option).toHaveAttribute('aria-disabled', 'true');
  });

  it('restores-focus-to-select-trigger-on-cancel-and-escape even for paused timer or draft-only static exam sessions', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(new Date('2026-12-01T10:00:00Z'));

    render(
      <HubProvider defaultCourseId={IS2099_COURSE.id}>
        <ExamArenaPage course={IS2099_COURSE} onGoLearn={() => {}} />
      </HubProvider>,
    );

    const paperSelect = screen.getByRole('combobox', { name: /Chọn đề thi/i });

    // 1. Paused timer after running 2 seconds
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu bấm giờ/i }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });
    fireEvent.click(screen.getByRole('button', { name: /Tạm dừng đồng hồ/i }));
    expect(screen.getByText('89:58')).toBeVisible();

    paperSelect.focus();
    await pickLiquiSelectOption(paperSelect, /ĐỀ MẪU 02/i);
    const dlgPaused = await screen.findByRole('alertdialog');
    fireEvent.click(within(dlgPaused).getByRole('button', { name: /^Hủy$/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    await waitFor(() => expect(document.activeElement).toBe(paperSelect));
    expect(screen.getByText('89:58')).toBeVisible();

    // 2. Draft-only without timer -> confirm reset -> draft-only again -> Escape
    await pickLiquiSelectOption(paperSelect, /ĐỀ MẪU 02/i);
    const dlgConfirm = await screen.findByRole('alertdialog');
    fireEvent.click(within(dlgConfirm).getByRole('button', { name: /Xác nhận đổi đề/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    await waitFor(() => expect(document.activeElement).toBe(paperSelect));

    const draftBox = screen.getAllByPlaceholderText(/Nháp lời giải hoặc ghi chú/i)[0] as HTMLTextAreaElement;
    fireEvent.change(draftBox, { target: { value: 'Chỉ có nháp chưa chạy giờ' } });
    paperSelect.focus();
    await pickLiquiSelectOption(paperSelect, /ĐỀ MẪU 01/i);
    const dlgEsc = await screen.findByRole('alertdialog');
    fireEvent.keyDown(dlgEsc, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    await waitFor(() => expect(document.activeElement).toBe(paperSelect));
    expect(draftBox.value).toBe('Chỉ có nháp chưa chạy giờ');
  });

  it('wires-valid-tabpanel-aria-across-all-11-migrated-workbench-tabs', async () => {
    const { DescriptiveStatsWorkbench } = await import('../../components/workbench/DescriptiveStatsWorkbench');
    const { DistributionSimulatorWorkbench } = await import('../../components/workbench/DistributionSimulatorWorkbench');
    const { InferenceCIWorkbench } = await import('../../components/workbench/InferenceCIWorkbench');
    const { NormalizationWorkbench } = await import('../../components/workbench/NormalizationWorkbench');
    const { DsaLinearWorkbench } = await import('../../components/workbench/DsaLinearWorkbench');
    const { DsaSortHeapWorkbench } = await import('../../components/workbench/DsaSortHeapWorkbench');
    const { DsaTreeHashWorkbench } = await import('../../components/workbench/DsaTreeHashWorkbench');
    const { PhysicsCircuitsWorkbench } = await import('../../components/workbench/PhysicsCircuitsWorkbench');
    const { PhysicsElectromagnetismWorkbench } = await import('../../components/workbench/PhysicsElectromagnetismWorkbench');
    const { PhysicsElectrostaticsWorkbench } = await import('../../components/workbench/PhysicsElectrostaticsWorkbench');
    const { PhysicsOpticsWorkbench } = await import('../../components/workbench/PhysicsOpticsWorkbench');

    const cases: Array<{ name: string; el: React.ReactElement }> = [
      { name: 'DescriptiveStatsWorkbench', el: <DescriptiveStatsWorkbench /> },
      { name: 'DistributionSimulatorWorkbench', el: <DistributionSimulatorWorkbench /> },
      { name: 'InferenceCIWorkbench', el: <InferenceCIWorkbench /> },
      { name: 'NormalizationWorkbench', el: <NormalizationWorkbench title="Chuẩn hóa CSDL" /> },
      { name: 'DsaLinearWorkbench', el: <DsaLinearWorkbench title="Cấu trúc tuyến tính" /> },
      { name: 'DsaSortHeapWorkbench', el: <DsaSortHeapWorkbench title="Sắp xếp & Heap" /> },
      { name: 'DsaTreeHashWorkbench', el: <DsaTreeHashWorkbench title="Cây & Bảng băm" /> },
      { name: 'PhysicsCircuitsWorkbench', el: <PhysicsCircuitsWorkbench title="Mạch điện" /> },
      { name: 'PhysicsElectromagnetismWorkbench', el: <PhysicsElectromagnetismWorkbench title="Điện từ" /> },
      { name: 'PhysicsElectrostaticsWorkbench', el: <PhysicsElectrostaticsWorkbench title="Tĩnh điện" /> },
      { name: 'PhysicsOpticsWorkbench', el: <PhysicsOpticsWorkbench title="Quang học" /> },
    ];

    for (const c of cases) {
      const { unmount } = render(c.el);
      const tabs = screen.getAllByRole('tab');
      expect(tabs.length, `${c.name} tab count`).toBeGreaterThanOrEqual(2);
      for (const tab of tabs) {
        const panelId = tab.getAttribute('aria-controls');
        expect(panelId, `${c.name} tab "${tab.textContent}" missing aria-controls`).toBeTruthy();
        const matches = document.querySelectorAll(`#${CSS.escape(panelId!)}`);
        expect(matches, `${c.name} panelId ${panelId} count`).toHaveLength(1);
        const panel = matches[0];
        expect(panel).toHaveAttribute('role', 'tabpanel');
        expect(tab.id).toBeTruthy();
        expect(panel.getAttribute('aria-labelledby')).toContain(tab.id);
        const selected = tab.getAttribute('aria-selected') === 'true';
        expect(panel.hasAttribute('hidden')).toBe(!selected);
      }
      // Click second tab -> switches active panel cleanly
      fireEvent.click(tabs[1]);
      const secondPanelId = tabs[1].getAttribute('aria-controls')!;
      expect(document.getElementById(secondPanelId)?.hasAttribute('hidden')).toBe(false);
      expect(document.getElementById(tabs[0].getAttribute('aria-controls')!)?.hasAttribute('hidden')).toBe(true);
      unmount();
    }
  });

  it('grades-offline-by-self-fallback-and-saves-once handles offline Groq failure, falls back to self-grade, saves once across reload, and displays Dashboard history', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(new TypeError('Failed to fetch'));

    const Harness: React.FC = () => {
      const [view, setView] = useState<'exams' | 'dashboard'>('exams');
      return (
        <HubProvider defaultCourseId={CNXHKH_COURSE.id}>
          <ProgressProvider defaultLessonId="cnxhkh-l1">
            <div>
              <button type="button" onClick={() => setView('dashboard')}>
                Mở Dashboard
              </button>
              {view === 'exams' ? (
                <ExamArenaPage course={CNXHKH_COURSE} onGoLearn={() => {}} />
              ) : (
                <DashboardPage courses={[CNXHKH_COURSE]} activeCourse={CNXHKH_COURSE} />
              )}
            </div>
          </ProgressProvider>
        </HubProvider>
      );
    };

    const view1 = render(<Harness />);

    // Start screen uses RadioGroup with descriptions for Thi thử / Luyện đề có gợi ý
    const modeRadioGroup = screen.getByRole('radiogroup', { name: /Chế độ làm đề/i });
    const guidedRadio = within(modeRadioGroup).getByRole('radio', { name: /Luyện đề có gợi ý/i });
    fireEvent.click(guidedRadio);
    expect(guidedRadio).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu làm đề/i }));
    expect(screen.getAllByText(/Từ khóa gợi ý/i)).toHaveLength(2);

    const textboxes = screen.getAllByRole('textbox');
    await typeIntoTipTap(textboxes[0], 'Bài làm tự luận câu 1 ngoại tuyến.');
    await typeIntoTipTap(textboxes[1], 'Bài làm tự luận câu 2 ngoại tuyến.');

    // Redraw while writing opens AlertDialog; Cancel preserves drafts
    fireEvent.click(screen.getByRole('button', { name: /Bốc đề mới/i }));
    const redrawDlg = await screen.findByRole('alertdialog');
    fireEvent.click(within(redrawDlg).getByRole('button', { name: /^Hủy$/i }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
    expect(screen.getAllByRole('textbox')[0].textContent).toBe('Bài làm tự luận câu 1 ngoại tuyến.');

    // Submit -> click Grade all -> network fails -> inline error + auto self-grade fallback
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài/i }));
    fireEvent.click(screen.getByRole('button', { name: /Chấm toàn bài bằng Groq/i }));

    await waitFor(() => {
      expect(screen.getAllByRole('status').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByRole('button', { name: /Thử lại/i }).length).toBeGreaterThanOrEqual(1);
    });

    // Self-grade both cards (forced into self-grade mode on network error)
    const cards = screen.getAllByTestId('exam-question-card');
    for (const card of cards) {
      const firstMet = within(card).getAllByRole('button', { name: /^Đạt đủ/i })[0];
      fireEvent.click(firstMet);
      fireEvent.click(within(card).getByRole('button', { name: /Xác nhận điểm tự chấm/i }));
    }

    const saveBtn = await screen.findByRole('button', { name: /Lưu kết quả/i });
    expect(saveBtn).toBeEnabled();
    fireEvent.click(saveBtn);
    fireEvent.click(saveBtn);

    // Reload -> still exactly 1 attempt in storage and visible in Dashboard
    view1.unmount();
    render(<Harness />);

    const stored = JSON.parse(window.localStorage.getItem(HUB_STORAGE_KEY) || '{}') as HubState;
    expect(stored.examAttempts).toHaveLength(1);
    expect(stored.examAttempts[0]).toMatchObject({
      courseId: 'cnxhkh',
      paperId: 'cnxhkh-random',
      mode: 'guided',
      gradeSource: 'self',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Mở Dashboard' }));
    expect(screen.getByText(/cnxhkh-random/i)).toBeVisible();
    expect(fetchSpy).toHaveBeenCalled();
  });
});
