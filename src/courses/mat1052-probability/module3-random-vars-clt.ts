import { ModuleSpec } from '../../domain/types';

export const MAT1052_MODULE_3: ModuleSpec = {
  id: 'mat1052-mod-3',
  order: 3,
  title: 'Biến Ngẫu nhiên, Phân phối Xác suất & CLT',
  sourceFile: 'Tuan06–07.pdf · CLO2 (20%)',
  description:
    'Mô hình chiếc hộp xác suất, tính Kỳ vọng/Phương sai biến tuyến tính, làm chủ Nhị thức · Hình học · Poisson · Chuẩn N(μ,σ²), Luật Số Lớn và Định lý Giới hạn Trung tâm.',
  lessons: [
    {
      id: 'mat1052-3-1',
      moduleId: 'mat1052-mod-3',
      orderLabel: 'Bài 3.1',
      title: 'Biến Ngẫu nhiên Rời rạc, Kỳ vọng E(X) & Phương sai Var(X)',
      subtitle: 'Tuần 06–07 · Tính chất tuyến tính E(aX+b) và Var(X±Y) khi độc lập',
      slideRange: 'Tuan6.pdf & Tuan7.pdf',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'mat1052-3-1-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Hàm khối xác suất PMF và 2 công thức Phương sai cực nhanh',
          narrative:
            'Với biến ngẫu nhiên rời rạc $X$, hàm khối xác suất $p_X(x) = P(X = x)$ luôn thỏa $p_X(x) \\ge 0$ và $\\sum_x p_X(x) = 1$.\n\n- **Kỳ vọng**: $E(X) = \\mu = \\sum_x x \\cdot p_X(x)$.\n- **Công thức tính nhanh Phương sai**: $\\text{Var}(X) = E(X^2) - [E(X)]^2$.\n- **Quy tắc biến đổi tuyến tính**: $E(aX + b) = aE(X) + b$, nhưng phương sai bình phương hệ số co giãn và bỏ qua hằng số tịnh tiến: $\\text{Var}(aX + b) = a^2\\text{Var}(X)$.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Cảnh báo thi Trắc nghiệm: Var(X - Y) khi X, Y độc lập!',
              body: 'Ngay cả khi lấy **hiệu** hai biến độc lập, độ bất định vẫn **cộng dồn** chứ không triệt tiêu: $\\text{Var}(X - Y) = \\text{Var}(X) + (-1)^2\\text{Var}(Y) = \\text{Var}(X) + \\text{Var}(Y)$!',
              slideSource: 'Tuan7.pdf',
            },
          ],
          workedExamples: [
            {
              id: 'ex-3-1-tuan7',
              title: 'Bài 2 Tuần 07: Số biểu mẫu cần xử lý',
              problemStatement: 'Cho $P(X=0)=0.04,\\; P(X=1)=0.32,\\; P(X=2)=0.64$. Tính $E(X)$ và $\\text{Var}(X)$.',
              steps: [
                {
                  label: 'Tính kỳ vọng E(X)',
                  markdownLatex: '$E(X) = 0(0.04) + 1(0.32) + 2(0.64) = 0 + 0.32 + 1.28 = 1.60$.',
                },
                {
                  label: 'Tính mô-men bậc hai E(X²)',
                  markdownLatex: '$E(X^2) = 0^2(0.04) + 1^2(0.32) + 2^2(0.64) = 0.32 + 2.56 = 2.88$.',
                },
                {
                  label: 'Suy ra Phương sai Var(X)',
                  markdownLatex: '$\\text{Var}(X) = E(X^2) - [E(X)]^2 = 2.88 - 1.60^2 = 2.88 - 2.56 = 0.32$.',
                },
              ],
              conclusion: 'E(X) = 1.60; Var(X) = 0.32 (SD ≈ 0.5657).',
            },
          ],
          workbench: {
            kind: 'stats-distribution',
            title: 'Khám phá Hàm khối Phân phối Rời rạc',
            statsPreset: { family: 'binomial' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Cho bảng phân phối $P(X=0)=0.04,\\; P(X=1)=0.32,\\; P(X=2)=0.64$. Nhập giá trị Phương sai $\\text{Var}(X)$:',
            targetValue: 0.32,
            tolerance: 0.01,
            precision: 2,
            solutionLatex: '\\text{Var}(X) = E(X^2) - [E(X)]^2 = 2.88 - 1.60^2 = 0.32',
            solutionSummary: 'Phương sai bằng 0.32 (chú ý đừng lấy căn bậc hai nếu đề hỏi Var chứ không hỏi SD!).',
            commonMistakeHints: [
              {
                wrongValue: 0.57,
                tolerance: 0.03,
                coachMessage: '~0.566 là Độ lệch chuẩn $SD(X) = \\sqrt{0.32}$, đề đang hỏi Phương sai $\\text{Var}(X)$!',
              },
              {
                wrongValue: 1.6,
                tolerance: 0.05,
                coachMessage: '1.6 là Kỳ vọng $E(X)$. Hãy dùng $E(X^2) - [E(X)]^2$.',
              },
            ],
            hints: ['Tính $E(X) = 1.60$ và $E(X^2) = 1^2(0.32) + 2^2(0.64) = 2.88$.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-3-2',
      moduleId: 'mat1052-mod-3',
      orderLabel: 'Bài 3.2',
      title: 'Phân phối Bernoulli, Nhị thức Bin(n, p) & Hình học Geo(p)',
      subtitle: 'Tuần 06 · Nhận diện đúng phép thử lặp độc lập vs đếm đến lần thành công đầu tiên',
      slideRange: 'Tuan6.pdf (tr. 30–60)',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'mat1052-3-2-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Dấu hiệu nhận biết ngay Bin(n, p) hay Geo(p) trên đề thi',
          narrative:
            '- **Nhị thức $X \\sim \\text{Bin}(n, p)$**: Số phép thử $n$ cố định trước, độc lập, xác suất thành công $p$ không đổi; đếm *tổng số lần thành công*:\n\n$$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}, \\quad E(X) = np, \\quad \\text{Var}(X) = np(1-p)$$\n\n- **Hình học $Y \\sim \\text{Geo}(p)$**: Lặp cho tới khi gặp *lần thành công đầu tiên ở phép thử thứ $k$*:\n\n$$P(Y = k) = (1-p)^{k-1} p, \\quad E(Y) = \\frac{1}{p}, \\quad \\text{Var}(Y) = \\frac{1-p}{p^2}$$',
          workbench: {
            kind: 'stats-distribution',
            title: 'Đồ thị Xác suất Nhị thức & Hình học',
            statsPreset: { family: 'binomial' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Một dây chuyền kiểm tra $n = 4$ linh kiện độc lập, xác suất mỗi linh kiện lỗi là $p = 0.2$. Tính $P(X = 1)$ (đúng 1 linh kiện lỗi, làm tròn 4 chữ số thập phân):',
            targetValue: 0.4096,
            tolerance: 0.002,
            precision: 4,
            solutionLatex: 'P(X = 1) = \\binom{4}{1} (0.2)^1 (0.8)^3 = 4 \\times 0.2 \\times 0.512 = 0.4096',
            solutionSummary: 'Có 4 vị trí có thể xảy ra 1 linh kiện lỗi nên phải nhân tổ hợp C(4,1) = 4.',
            commonMistakeHints: [
              {
                wrongValue: 0.1024,
                tolerance: 0.005,
                coachMessage: 'Bạn vừa tính $0.2 \\times 0.8^3 = 0.1024$ mà quên nhân hệ số chọn vị trí $\\binom{4}{1} = 4$!',
              },
            ],
            hints: ['Nhớ hệ số tổ hợp $\\binom{4}{1} = 4$ nhân với $0.2^1 \\cdot 0.8^3$.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-3-3',
      moduleId: 'mat1052-mod-3',
      orderLabel: 'Bài 3.3',
      title: 'Phân phối Poisson Pois(λ) & Xấp xỉ Biến cố Hiếm',
      subtitle: 'Tuần 06 · Đếm sự kiện trong khoảng thời gian/không gian với E(X) = Var(X) = λ',
      slideRange: 'Tuan6.pdf (tr. 61–80)',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'mat1052-3-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Khi n rất lớn, p rất nhỏ ⇒ chuyển sang Poisson(λ = np)',
          narrative:
            'Biến ngẫu nhiên $X \\sim \\text{Pois}(\\lambda)$ đếm số biến cố độc lập xảy ra trong 1 khoảng thời gian/vùng không gian cố định với tốc độ trung bình $\\lambda > 0$:\n\n$$P(X = k) = \\frac{e^{-\\lambda} \\lambda^k}{k!}, \\quad E(X) = \\text{Var}(X) = \\lambda$$\n\nLưu ý quy đổi đơn vị thời gian trước khi bấm máy: nếu trung bình có $3$ cuộc gọi mỗi phút thì trong **2 phút**, $\\lambda_{\\text{mới}} = 6$!',
          workbench: {
            kind: 'stats-distribution',
            title: 'Mô phỏng Cột Xác suất Poisson(λ)',
            statsPreset: { family: 'poisson' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Số yêu cầu lỗi gửi tới máy chủ trong 1 giờ tuân theo $\\text{Pois}(\\lambda = 3)$. Tính xác suất có đúng $k = 2$ yêu cầu lỗi ($e^{-3} \\approx 0.0498$, làm tròn 4 chữ số thập phân):',
            targetValue: 0.224,
            tolerance: 0.003,
            precision: 4,
            solutionLatex: 'P(X = 2) = \\frac{e^{-3} \\cdot 3^2}{2!} = 4.5 \\cdot e^{-3} \\approx 0.2240',
            solutionSummary: 'P(X = 2) ≈ 0.2240.',
            commonMistakeHints: [
              {
                wrongValue: 0.4481,
                tolerance: 0.01,
                coachMessage: 'Chú ý chia cho $2! = 2$ ở mẫu số nhé!',
              },
            ],
            hints: ['Thay $k = 2, \\lambda = 3$ vào $\\frac{e^{-\\lambda} \\lambda^k}{k!}$.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-3-4',
      moduleId: 'mat1052-mod-3',
      orderLabel: 'Bài 3.4',
      title: 'Phân phối Chuẩn N(μ, σ²) & Quy đổi Chuẩn tắc Z',
      subtitle: 'Tuần 07 · Tích phân mật độ liên tục bằng 0 tại điểm đơn, Quy tắc 68–95–99.7',
      slideRange: 'Tuan7.pdf (tr. 45–74)',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'mat1052-3-4-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Biến liên tục: P(X = a) = 0 & Tra bảng hai chiều Φ(z)',
          narrative:
            'Với phân phối liên tục $X \\sim N(\\mu, \\sigma^2)$, xác suất là **diện tích** dưới đường cong hình chuông, nên tại 1 điểm bất kỳ $P(X = c) = 0$ (tức $P(X < c) = P(X \\le c)$).\n\nMọi biến chuẩn đều được quy về Chuẩn tắc $Z \\sim N(0, 1)$ qua phép biến đổi:\n\n$$Z = \\frac{X - \\mu}{\\sigma} \\implies P(X \\le b) = \\Phi\\left(\\frac{b - \\mu}{\\sigma}\\right)$$\n\nQuy tắc nhẩm nhanh đề trắc nghiệm **68–95–99.7**: khoảng $\\mu \\pm 1\\sigma$ chứa $\\approx 68\\%$, $\\mu \\pm 2\\sigma$ chứa $\\approx 95\\%$, $\\mu \\pm 3\\sigma$ chứa $\\approx 99.7\\%$.',
          workbench: {
            kind: 'stats-distribution',
            title: 'Máy tính Diện tích Đường cong Chuẩn N(μ, σ²)',
            caption: 'Nhập μ, σ và cận [a, b] để thấy phần diện tích tô màu cập nhật tức thì.',
            statsPreset: { family: 'normal' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Điểm thi cuối kỳ tuân theo phân phối chuẩn $X \\sim N(70,\\; 10^2)$. Biết $\\Phi(1.96) = 0.9750$. Tìm tỷ lệ thí sinh đạt từ $89.6$ điểm trở lên ($P(X \\ge 89.6)$):',
            targetValue: 0.025,
            tolerance: 0.002,
            precision: 3,
            solutionLatex: 'z = \\frac{89.6 - 70}{10} = 1.96 \\implies P(X \\ge 89.6) = 1 - \\Phi(1.96) = 1 - 0.9750 = 0.025',
            solutionSummary: 'Chỉ khoảng 2.5% thí sinh đạt từ 89.6 điểm trở lên.',
            commonMistakeHints: [
              {
                wrongValue: 0.975,
                tolerance: 0.01,
                coachMessage: '0.975 là phần diện tích BÊN TRÁI $P(X \\le 89.6)$. Đề hỏi từ $89.6$ trở lên nên nhớ lấy $1 - \\Phi(z)$!',
              },
            ],
            hints: ['Tính $z = (89.6 - 70)/10$, rồi lấy $1 - \\Phi(z)$ cho phần đuôi bên phải.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-3-5',
      moduleId: 'mat1052-mod-3',
      orderLabel: 'Bài 3.5',
      title: 'Luật Số Lớn (LLN) & Định lý Giới hạn Trung tâm (CLT)',
      subtitle: 'Tuần 07 · Xương sống của toàn bộ Thống kê Suy diễn (tránh nhầm σ và σ/√n)',
      slideRange: 'Tuan7.pdf (tr. 75–94)',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'mat1052-3-5-s1',
          phaseLabel: 'Khám phá',
          title: 'Biến tổng thể bị lệch mạnh, nhưng trung bình mẫu vẫn thành Hình chuông!',
          narrative:
            '- **Luật Số Lớn (LLN)**: Khi $n \\to \\infty$, trung bình mẫu $\\bar{X}_n$ hội tụ về trung bình thật $\\mu$.\n- **Định lý Giới hạn Trung tâm (CLT)**: Nếu lấy mẫu ngẫu nhiên độc lập cỡ $n$ đủ lớn (thường $n \\ge 30$) từ tổng thể bất kỳ có kỳ vọng $\\mu$ và độ lệch chuẩn $\\sigma$, thì trung bình mẫu $\\bar{X}$ xấp xỉ phân phối chuẩn:\n\n$$\\bar{X} \\approx N\\left(\\mu,\\; \\frac{\\sigma^2}{n}\\right) \\quad \\text{với Sai số chuẩn } SE(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}}$$\n\nHãy bấm **"Gieo 200 mẫu mới"** ở Lab CLT bên phải và tăng thanh trượt $n$ từ $2$ lên $45$ để tận mắt thấy biểu đồ cột gom gọn thành hình chuông đối xứng quanh $\\mu$!',
          workbench: {
            kind: 'stats-distribution',
            title: 'Lab Gieo 200 Mẫu Kiểm chứng CLT',
            statsPreset: { family: 'clt' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Một tổng thể lệch phải có $\\mu = 50, \\sigma = 12$. Chọn ngẫu nhiên một mẫu độc lập cỡ $n = 36$. Tính **độ lệch chuẩn của trung bình mẫu** ($SE = \\sigma / \\sqrt{n}$):',
            targetValue: 2,
            tolerance: 0.02,
            precision: 2,
            solutionLatex: 'SE(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}} = \\frac{12}{\\sqrt{36}} = \\frac{12}{6} = 2',
            solutionSummary: 'Cỡ mẫu n = 36 giúp thu hẹp độ phân tán của trung bình mẫu đi 6 lần so với từng cá thể.',
            commonMistakeHints: [
              {
                wrongValue: 12,
                tolerance: 0.2,
                coachMessage: '12 là độ lệch chuẩn của 1 cá thể đơn lẻ $\\sigma$. Với TRUNG BÌNH MẪU $\\bar{X}$, bắt buộc chia cho $\\sqrt{n} = 6$!',
              },
              {
                wrongValue: 0.33,
                tolerance: 0.05,
                coachMessage: 'Bạn vừa chia cho $n = 36$ thay vì căn bậc hai $\\sqrt{n} = 6$!',
              },
            ],
            hints: ['Áp dụng công thức $SE = \\sigma / \\sqrt{n}$.'],
          },
        },
      ],
    },
  ],
};
