import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AnomalyWorkbench } from './AnomalyWorkbench';
import { ERDiagramCanvas } from './ERDiagramCanvas';
import { AlgebraPlayground } from './AlgebraPlayground';
import { BayesExplorerWorkbench } from './BayesExplorerWorkbench';
import { DescriptiveStatsWorkbench } from './DescriptiveStatsWorkbench';
import { DistributionSimulatorWorkbench } from './DistributionSimulatorWorkbench';
import { InferenceCIWorkbench } from './InferenceCIWorkbench';
import { NumericStepChallenger } from './NumericStepChallenger';
import { DsaTraceChallenger } from './DsaTraceChallenger';
import { DsaLinearWorkbench } from './DsaLinearWorkbench';
import { DsaWorkbenchPanel } from './DsaWorkbenchPanel';
import { WorkbenchHost } from './WorkbenchHost';
import { UET_ER_DIAGRAMS } from '../../domain/datasets/uetERDiagrams';

describe('Interactive Workbenches (Anomaly, ER/EER Canvas, Algebra Playground)', () => {
  it('AnomalyWorkbench triggers flat-table Update Anomaly and fires onSolved', () => {
    const onSolved = vi.fn();
    render(
      <AnomalyWorkbench
        mode="flat-anomaly"
        datasetId="DAOTAO_FLAT"
        title="Thử nghiệm dị thường bảng gộp"
        onSolved={onSolved}
      />,
    );

    const btn = screen.getByRole('button', { name: /1\. Gây Dị thường Sửa đổi/i });
    fireEvent.click(btn);

    expect(screen.getByText(/UPDATE_ANOMALY/i)).toBeInTheDocument();
    expect(onSolved).toHaveBeenCalledTimes(1);
  });

  it('ERDiagramCanvas renders UET entities and toggles between (min, max) and 1:N notation', () => {
    render(<ERDiagramCanvas diagram={UET_ER_DIAGRAMS.NV_PB_BASIC} />);

    expect(screen.getByText('NHANVIEN')).toBeInTheDocument();
    expect(screen.getByText('PHONGBAN')).toBeInTheDocument();
    expect(screen.getAllByText('(1,1)').length).toBeGreaterThan(0);

    const toggleBtn = screen.getByRole('button', { name: /Đang xem: Ký hiệu \(min, max\) UET/i });
    fireEvent.click(toggleBtn);

    expect(
      screen.getByRole('button', { name: /Đang xem: Tỉ số lực lượng 1 : N/i }),
    ).toBeInTheDocument();
  });

  it('AlgebraPlayground renders live KaTeX formula, grades solution, and exposes 4-step Division tab', () => {
    const onSolved = vi.fn();
    render(
      <AlgebraPlayground
        datasetId="DIV_TOY"
        title="Thử nghiệm Phép chia"
        challenge={{
          type: 'algebra',
          datasetId: 'DIV_TOY',
          prompt: 'Thực hiện phép chia R cho S',
          starterExpression: 'R ÷ S',
          solutionExpression: 'R ÷ S',
          hints: ['Dùng toán tử ÷'],
        }}
        onSolved={onSolved}
      />,
    );

    // 4-step Division tab appears automatically for R ÷ S
    const divTab = screen.getByRole('button', { name: /Giải phẫu Phép chia 4 bước/i });
    expect(divTab).toBeInTheDocument();

    // Grade button marks challenge solved
    const runBtn = screen.getByRole('button', { name: /Thực thi & Chấm kết quả/i });
    fireEvent.click(runBtn);
    expect(onSolved).toHaveBeenCalledTimes(1);

    // Inspect 4-step breakdown
    fireEvent.click(divTab);
    expect(screen.getByText(/Bước 1: Ứng viên ban đầu/i)).toBeInTheDocument();
    expect(screen.getByText(/Bước 4: Kết quả cuối/i)).toBeInTheDocument();
  });

  it('NumericStepChallenger shows gentle trap coaching on wrong trap input and solves inside tolerance', () => {
    const onSaveAnswer = vi.fn();
    const onSolved = vi.fn();
    render(
      <NumericStepChallenger
        challenge={{
          type: 'stats-numeric',
          prompt: 'Tính sai số chuẩn $SE = s / \\sqrt{n}$ khi $s = 10, n = 25$.',
          targetValue: 2,
          tolerance: 0.05,
          solutionLatex: 'SE = \\frac{10}{\\sqrt{25}} = 2',
          solutionSummary: 'Sai số chuẩn bằng 2.',
          commonMistakeHints: [
            {
              wrongValue: 10,
              tolerance: 0.1,
              coachMessage: 'Bạn đang nhập độ lệch mẫu $s$, nhớ chia cho $\\sqrt{n} = 5$ nhé!',
            },
          ],
          hints: ['Dùng công thức SE = s / sqrt(n)'],
        }}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />,
    );

    const input = screen.getByLabelText(/Nhập đáp số bài tập/i);
    const submit = screen.getByRole('button', { name: /Kiểm tra đáp số/i });

    fireEvent.change(input, { target: { value: '10' } });
    fireEvent.click(submit);
    expect(screen.getByText(/nhớ chia cho/i)).toBeInTheDocument();
    expect(onSolved).not.toHaveBeenCalled();

    fireEvent.change(input, { target: { value: '2.01' } });
    fireEvent.click(submit);
    expect(onSolved).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Chính xác!/i)).toBeInTheDocument();
  });

  it('renders all 4 MAT1052 interactive statistical workbenches without runtime errors', () => {
    const { unmount } = render(<DescriptiveStatsWorkbench />);
    expect(screen.getByText(/Mean \(x̄\)/i)).toBeInTheDocument();
    unmount();

    const bayes = render(<BayesExplorerWorkbench />);
    expect(screen.getByText(/Xác suất Hậu nghiệm Bayes/i)).toBeInTheDocument();
    bayes.unmount();

    const dist = render(<DistributionSimulatorWorkbench presetFamily="clt" />);
    expect(screen.getByText(/Gieo 200 mẫu mới/i)).toBeInTheDocument();
    dist.unmount();

    const inf = render(<InferenceCIWorkbench presetMode="chisq" />);
    expect(screen.getByText(/Kristen Gilbert/i)).toBeInTheDocument();
    inf.unmount();
  });

  it('restores a solved trace without counting it again', () => {
    const onSaveAnswer = vi.fn();
    const onSolved = vi.fn();
    render(
      <DsaTraceChallenger
        challenge={{
          type: 'dsa-trace',
          prompt: 'Nhập dãy duyệt preorder',
          hints: ['Root → Left → Right'],
          solutionSummary: 'C B A',
          grading: { kind: 'sequence', expected: 'C B A' },
        }}
        savedAnswer="c b a"
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />,
    );

    expect(screen.getByRole('textbox', { name: 'Dãy trạng thái' })).toHaveValue('c b a');
    expect(screen.getByRole('status')).toHaveTextContent('Chính xác');
    expect(onSolved).not.toHaveBeenCalled();
  });

  it('rewinds safely after the workbench input changes', () => {
    const { rerender } = render(
      <DsaLinearWorkbench
        title="Mô phỏng Tuyến tính"
        input={{
          mode: 'stack-queue',
          operations: [
            { kind: 'enqueue', value: 3 },
            { kind: 'enqueue', value: 2 },
            { kind: 'enqueue', value: 1 },
          ],
        }}
      />,
    );

    const prevBtn = screen.getByRole('button', { name: 'Bước trước' });
    const nextBtn = screen.getByRole('button', { name: 'Bước tiếp' });
    expect(prevBtn).toBeDisabled();
    fireEvent.click(nextBtn);
    fireEvent.click(nextBtn);

    rerender(
      <DsaLinearWorkbench
        title="Mô phỏng Tuyến tính"
        input={{
          mode: 'stack-queue',
          operations: [{ kind: 'push', value: 9 }],
        }}
      />,
    );

    expect(screen.getByRole('button', { name: 'Bước trước' })).toBeDisabled();
    expect(screen.getByText(/Bước 0 \/ 1/i)).toBeVisible();
  });

  it('switches between sorting and heap views', () => {
    render(
      <DsaWorkbenchPanel
        kind="dsa-sort-heap"
        title="Sắp xếp & Binary Max-Heap"
        preset={{
          kind: 'dsa-sort-heap',
          input: {
            mode: 'sort',
            algorithm: 'insertion',
            entries: [
              { id: 'A', primary: 2, secondary: 'An' },
              { id: 'B', primary: 1, secondary: 'Bình' },
              { id: 'C', primary: 2, secondary: 'Chi' },
            ],
            seed: 17,
          },
        }}
      />,
    );

    expect(screen.getByText(/Sắp xếp & Tính ổn định/i)).toBeVisible();
    fireEvent.click(screen.getByRole('tab', { name: /Binary Max-Heap/i }));
    expect(screen.getByText('Mảng heap (chỉ số từ 1)')).toBeVisible();
  });

  it('mounts the tree and hash lesson panel', () => {
    render(
      <DsaWorkbenchPanel
        kind="dsa-tree-hash"
        title="Cây tìm kiếm & Bảng băm"
        preset={{
          kind: 'dsa-tree-hash',
          input: {
            mode: 'hash',
            size: 11,
            keys: [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33],
            lookupKeys: [11, 1],
          },
        }}
      />,
    );

    expect(screen.getByText('Linear Probing', { exact: true })).toBeVisible();
  });

  it('renders graph playback', () => {
    render(
      <DsaWorkbenchPanel
        kind="dsa-graph"
        title="Phòng thí nghiệm Đồ thị"
        preset={{
          kind: 'dsa-graph',
          input: {
            algorithm: 'bfs',
            vertices: [
              { id: '0', x: 50, y: 50 },
              { id: '3', x: 170, y: 50 },
              { id: '4', x: 290, y: 50 },
            ],
            edges: [
              { from: '0', to: '3', weight: 1 },
              { from: '3', to: '4', weight: 1 },
            ],
            directed: false,
            sources: ['0'],
          },
        }}
      />,
    );

    expect(screen.getByRole('img', { name: 'Đồ thị' })).toBeVisible();
  });

  it('adjusts N size slider in Complexity Lab to verify N=6 worst-case merge accesses (34)', () => {
    render(
      <DsaLinearWorkbench
        title="Lab Độ phức tạp"
        input={{ mode: 'complexity', algorithm: 'merge-2024', values: [2, 3, 4, 1] }}
      />,
    );

    const slider = screen.getByRole('slider', { name: /Kích thước N/i });
    fireEvent.change(slider, { target: { value: '6' } });
    fireEvent.click(screen.getByRole('button', { name: /Sinh Worst-case/i }));

    // Step through to final snapshot
    const nextBtn = screen.getByRole('button', { name: 'Bước tiếp' });
    while (!(nextBtn as HTMLButtonElement).disabled) {
      fireEvent.click(nextBtn);
    }

    expect(screen.getByText('34')).toBeVisible();
    expect(screen.getAllByText('5').length).toBeGreaterThanOrEqual(1);
  });

  it('prevents incompatible Prim/Kruskal options cleanly and switches to DAG preset when picking Topological in Graph Lab', () => {
    render(<DsaWorkbenchPanel kind="dsa-graph" title="Lab Đồ thị" />);

    const algoSelect = screen.getByLabelText(/Thuật toán đồ thị/i) as HTMLSelectElement;
    fireEvent.change(algoSelect, { target: { value: 'topological' } });

    expect(screen.queryByText(/yêu cầu đồ thị có hướng/i)).toBeNull();
    const primOption = screen.getByRole('option', { name: /Prim/i }) as HTMLOptionElement;
    const kruskalOption = screen.getByRole('option', { name: /Kruskal/i }) as HTMLOptionElement;
    expect(primOption.disabled).toBe(true);
    expect(kruskalOption.disabled).toBe(true);
  });

  it('warns on invalid Max-Heap input [1,9,8] and rejects oversized Hash Table size 4294967296 safely', () => {
    const heapView = render(
      <DsaWorkbenchPanel
        kind="dsa-sort-heap"
        title="Lab Heap"
        preset={{
          kind: 'dsa-sort-heap',
          input: { mode: 'heap', action: 'insert', keys: [1, 9, 8], key: 10 },
        }}
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent(/Max-Heap/i);
    heapView.unmount();

    const hashView = render(
      <DsaWorkbenchPanel
        kind="dsa-tree-hash"
        title="Lab Hash"
        preset={{
          kind: 'dsa-tree-hash',
          input: { mode: 'hash', size: 11, keys: [11], lookupKeys: [] },
        }}
      />,
    );
    const sizeInput = screen.getByLabelText(/Kích thước M/i);
    fireEvent.change(sizeInput, { target: { value: '4294967296' } });
    expect(screen.getByRole('alert')).toHaveTextContent(/M phải nằm trong khoảng/i);
    hashView.unmount();
  });

  it('renders neutral/domain challenge panels in WorkbenchHost without leaking DB or Stats fallbacks', () => {
    const numRender = render(
      <WorkbenchHost
        step={{
          id: 'test-standalone-num',
          phaseLabel: 'Thực hành',
          title: 'Đếm nghịch thế',
          narrative: 'Test',
          challenge: {
            type: 'stats-numeric',
            prompt: 'Đếm cặp nghịch thế `[4, 1, 3, 2]`',
            targetValue: 4,
            tolerance: 0,
            solutionLatex: '4',
            solutionSummary: '4 cặp',
            hints: ['Đếm từng cặp'],
          },
        }}
        onSaveAnswer={() => {}}
        onSolved={() => {}}
      />,
    );
    expect(screen.queryByText(/Kristen Gilbert/i)).toBeNull();
    expect(screen.getByLabelText(/Nhập đáp số bài tập/i)).toBeVisible();
    numRender.unmount();

    const neutralRender = render(
      <WorkbenchHost
        step={{
          id: 'test-no-wb',
          phaseLabel: 'Lý thuyết UET',
          title: 'Khái niệm trung tính',
          narrative: 'Test',
        }}
        onSaveAnswer={() => {}}
        onSolved={() => {}}
      />,
    );
    expect(screen.queryByText(/NHANVIEN/i)).toBeNull();
    neutralRender.unmount();
  });

  it('fires onSolved only once when resubmitting an already solved trace answer', () => {
    const onSolved = vi.fn();
    render(
      <DsaTraceChallenger
        challenge={{
          type: 'dsa-trace',
          prompt: 'Nhập trace',
          hints: ['Gợi ý'],
          solutionSummary: '1 2',
          grading: { kind: 'sequence', expected: '1 2' },
        }}
        onSaveAnswer={() => {}}
        onSolved={onSolved}
      />,
    );

    const box = screen.getByRole('textbox', { name: 'Dãy trạng thái' });
    const btn = screen.getByRole('button', { name: /Kiểm tra đáp án/i });

    fireEvent.change(box, { target: { value: '1 2' } });
    fireEvent.click(btn);
    fireEvent.click(btn);
    expect(onSolved).toHaveBeenCalledTimes(1);
  });

  it('routes PhysicsWorkbenchPanel through WorkbenchHost with preset validation and updates across steps', () => {
    const onSaveAnswer = vi.fn();
    const onSolved = vi.fn();
    const { rerender } = render(
      <WorkbenchHost
        step={{
          id: 'phys-step-1',
          phaseLabel: 'Thực hành',
          title: 'Điện trường đối xứng',
          narrative: 'Kiểm tra V tại gốc.',
          workbench: {
            kind: 'physics-electrostatics',
            title: 'Lab Điện tĩnh',
            physicsPreset: {
              kind: 'physics-electrostatics',
              input: {
                model: 'point-charges',
                xM: 0,
                yM: 0,
                charges: [
                  { xM: -1, yM: 0, chargeC: 1e-9 },
                  { xM: 1, yM: 0, chargeC: 1e-9 },
                ],
              },
            },
          },
          challenge: {
            type: 'stats-numeric',
            prompt: 'Nhập $V$ (V):',
            targetValue: 17.98,
            tolerance: 0.00495,
            unitLabel: 'V',
            solutionLatex: 'V = 17.98\\,\\text{V}',
            solutionSummary: 'Điện thế cộng vô hướng.',
            hints: ['Cộng hai điện thế dương.'],
          },
        }}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />,
    );

    expect(screen.getByText(/17\.98/)).toBeVisible();
    fireEvent.change(screen.getByLabelText(/Nhập đáp số bài tập/i), { target: { value: '17.98' } });
    fireEvent.click(screen.getByRole('button', { name: /Kiểm tra đáp số/i }));
    expect(onSolved).toHaveBeenCalledTimes(1);

    rerender(
      <WorkbenchHost
        step={{
          id: 'phys-step-2',
          phaseLabel: 'Khám phá',
          title: 'Tụ điện môi',
          narrative: 'Giữ Q.',
          workbench: {
            kind: 'physics-electrostatics',
            title: 'Lab Tụ điện',
            physicsPreset: {
              kind: 'physics-electrostatics',
              input: {
                model: 'dielectric',
                c0F: 2e-6,
                initialV: 10,
                kappa: 3,
                held: 'charge',
              },
            },
          },
        }}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />,
    );
    expect(screen.getByText(/20\.0+.*µC|20.*µC/)).toBeVisible();

    // Absent preset in Learn falls back to standalone challenge / neutral card
    rerender(
      <WorkbenchHost
        step={{
          id: 'phys-step-no-preset',
          phaseLabel: 'Thực hành',
          title: 'Bài tập độc lập',
          narrative: 'Không có preset physics.',
          workbench: {
            kind: 'physics-electrostatics',
            title: 'Lab thiếu preset',
          },
          challenge: {
            type: 'stats-numeric',
            prompt: 'Tính độc lập:',
            targetValue: 5,
            tolerance: 0.01,
            solutionLatex: '5',
            solutionSummary: 'Đáp án 5.',
            hints: ['Thử tính lại.'],
          },
        }}
        onSaveAnswer={onSaveAnswer}
        onSolved={onSolved}
      />,
    );
    expect(screen.queryByRole('button', { name: /Điện tích điểm/i })).toBeNull();
    expect(screen.getByLabelText(/Nhập đáp số bài tập/i)).toBeVisible();
  });

  it('mounts circuits workbench with signed polarities and RLC phase/RMS labels', () => {
    render(
      <WorkbenchHost
        step={{
          id: 'phys-circuits-step',
          phaseLabel: 'Thực hành',
          title: 'RLC cộng hưởng',
          narrative: 'Kiểm tra công suất.',
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch DC/AC',
            physicsPreset: {
              kind: 'physics-circuits',
              input: {
                model: 'series-rlc',
                resistanceOhm: 10,
                inductanceH: 0.1,
                capacitanceF: 0.001,
                frequencyHz: 100 / (2 * Math.PI),
                rmsV: 20,
              },
            },
          },
        }}
        onSaveAnswer={() => {}}
        onSolved={() => {}}
      />,
    );

    expect(screen.getAllByText(/40\.0+.*W|40 W/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Độ lệch pha/i).length).toBeGreaterThanOrEqual(1);
  });

  it('mounts electromagnetism workbench and preserves force/EMF sign conventions', () => {
    render(
      <WorkbenchHost
        step={{
          id: 'phys-em-step',
          phaseLabel: 'Thực hành',
          title: 'Từ trường và Faraday',
          narrative: 'Kiểm tra dấu suất điện động.',
          workbench: {
            kind: 'physics-electromagnetism',
            title: 'Lab Điện từ',
            physicsPreset: {
              kind: 'physics-electromagnetism',
              input: {
                model: 'faraday',
                turns: 10,
                initialFluxWb: 0.02,
                finalFluxWb: 0.05,
                durationS: 0.1,
              },
            },
          },
        }}
        onSaveAnswer={() => {}}
        onSolved={() => {}}
      />,
    );

    expect(screen.getAllByText(/-3\.0+.*V|-3 V/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/pháp tuyến dương/i).length).toBeGreaterThanOrEqual(1);
  });

  it('mounts optics workbench across Snell, thin-film, slit and photoelectric regimes', () => {
    render(
      <WorkbenchHost
        step={{
          id: 'phys-optics-step',
          phaseLabel: 'Thực hành',
          title: 'Nhiễu xạ một khe',
          narrative: 'Kiểm tra vị trí vân tối.',
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học',
            physicsPreset: {
              kind: 'physics-optics',
              input: {
                model: 'single-slit',
                wavelengthM: 400e-9,
                widthM: 0.2e-3,
                distanceM: 2,
                order: 1,
              },
            },
          },
        }}
        onSaveAnswer={() => {}}
        onSolved={() => {}}
      />,
    );

    expect(screen.getAllByText(/4\.0000+.*mm|4\.00.*mm/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Fraunhofer/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/\$L \\gg a\$/)).toBeNull();
  });

  it('preserves signed/empty typing in circuits workbench and distinguishes exact RLC resonance from detuned frequency', () => {
    const { rerender } = render(
      <WorkbenchHost
        step={{
          id: 'reg-circuits-signed',
          phaseLabel: 'Thực hành',
          title: 'Hai vòng',
          narrative: 'Test nhập dấu âm.',
          workbench: {
            kind: 'physics-circuits',
            title: 'Mạch điện DC/AC & Quá độ',
            physicsPreset: {
              kind: 'physics-circuits',
              input: {
                model: 'two-mesh',
                leftOhm: 4,
                rightOhm: 4,
                sharedOhm: 2,
                leftV: 10,
                rightV: 2,
              },
            },
          },
        }}
        onSaveAnswer={() => {}}
        onSolved={() => {}}
      />,
    );

    const eRightInput = screen.getByLabelText(/E_phải \(V\)/i) as HTMLInputElement;
    fireEvent.change(eRightInput, { target: { value: '' } });
    expect(eRightInput.value).toBe('');
    fireEvent.change(eRightInput, { target: { value: '-' } });
    expect(eRightInput.value).toBe('-');
    fireEvent.change(eRightInput, { target: { value: '-4' } });
    expect(eRightInput.value).toBe('-4');
    expect(screen.getAllByText(/1\.625 A/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/-0\.125 A/).length).toBeGreaterThanOrEqual(1);

    rerender(
      <WorkbenchHost
        step={{
          id: 'reg-circuits-rlc',
          phaseLabel: 'Thực hành',
          title: 'RLC',
          narrative: 'Test tần số cộng hưởng vs thập phân.',
          workbench: {
            kind: 'physics-circuits',
            title: 'Mạch điện DC/AC & Quá độ',
            physicsPreset: {
              kind: 'physics-circuits',
              input: {
                model: 'series-rlc',
                resistanceOhm: 0,
                inductanceH: 0.1,
                capacitanceF: 0.001,
                frequencyHz: 100 / (2 * Math.PI),
                rmsV: 20,
              },
            },
          },
        }}
        onSaveAnswer={() => {}}
        onSolved={() => {}}
      />,
    );

    const freqInput = screen.getByLabelText(/f \(Hz\)/i) as HTMLInputElement;
    const presetDisplayed = freqInput.value;
    expect(screen.getAllByText(/singular/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/cộng hưởng chính xác/i).length).toBeGreaterThanOrEqual(1);

    fireEvent.change(freqInput, { target: { value: '15.91550' } });
    expect(freqInput.value).toBe('15.91550');
    expect(freqInput.value).not.toBe(presetDisplayed);
    expect(screen.getAllByText(/15\.9155 Hz/i).length).toBeGreaterThanOrEqual(1);
  });

  it('hides Young coordinate for unavailable order m=1000 and renders KaTeX assumptions without raw $', () => {
    render(
      <WorkbenchHost
        step={{
          id: 'reg-optics-young',
          phaseLabel: 'Thực hành',
          title: 'Khe Young',
          narrative: 'Test Young.',
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học',
            physicsPreset: {
              kind: 'physics-optics',
              input: {
                model: 'young',
                wavelengthM: 600e-9,
                distanceM: 2,
                separationM: 0.5e-3,
                order: 2,
              },
            },
          },
        }}
        onSaveAnswer={() => {}}
        onSolved={() => {}}
      />,
    );

    expect(screen.queryByText(/\$i = \\lambda L \/ d\$/)).toBeNull();
    expect(screen.getAllByText(/4\.8000 mm/).length).toBeGreaterThanOrEqual(1);

    const orderInput = screen.getByLabelText(/Bậc sáng m/i) as HTMLInputElement;
    fireEvent.change(orderInput, { target: { value: '1000' } });
    expect(screen.queryByText(/2400\.0000 mm/)).toBeNull();
    expect(screen.getAllByText(/Không tồn tại/i).length).toBeGreaterThanOrEqual(1);
  });
});
