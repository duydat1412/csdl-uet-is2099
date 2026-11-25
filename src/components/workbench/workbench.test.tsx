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
});
