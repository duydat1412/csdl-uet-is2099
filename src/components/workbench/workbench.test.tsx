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
});
