import { ModuleSpec } from '../../domain/types';

export const MAT1052_MODULE_5: ModuleSpec = {
  id: 'mat1052-mod-5',
  order: 5,
  title: 'Kiểm định Giả thuyết Thống kê (Z, t, 2 Mẫu & χ²)',
  sourceFile: 'Tuan10–11.pdf · CLO3 Trọng tâm (40%)',
  description:
    'Chặng chiếm tỷ trọng điểm lớn nhất đề thi cuối kỳ: Đặt H₀/Hₐ, hiểu đúng p-value, cân bằng sai lầm Loại I/II, giải kiểm định 1 mẫu · ghép cặp · độc lập · χ² theo khung tự luận 4 bước UET.',
  lessons: [
    {
      id: 'mat1052-5-1',
      moduleId: 'mat1052-mod-5',
      orderLabel: 'Bài 5.1',
      title: 'Tư duy Kiểm định Giả thuyết: H₀ / Hₐ & Ý nghĩa p-value',
      subtitle: 'Tuần 10 · Không bao giờ "chấp nhận H₀" và tránh hiểu sai p-value',
      slideRange: 'Tuan10.pdf (tr. 43–90)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'mat1052-5-1-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Phòng xử án Thống kê: Suy đoán vô tội H₀ và Bằng chứng p-value',
          narrative:
            '- **Giả thuyết không $H_0$**: luôn mang dấu **$=$** (trạng thái mặc định, "vô tội cho đến khi chứng minh được khác đi").\n- **Giả thuyết đối $H_a$**: điều ta nghi ngờ muốn tìm bằng chứng ủng hộ ($\\neq, >, <$).\n- **Giá trị $p$ ($p$-value)**: xác suất thu được thống kê mẫu cực đoan bằng hoặc hơn mẫu hiện tại **NẾU $H_0$ là đúng**.\n\n**Quy tắc vàng**: Nếu $p < \\alpha \\implies$ **Bác bỏ $H_0$**. Nếu $p \\ge \\alpha \\implies$ **Chưa đủ bằng chứng bác bỏ $H_0$** (tuyệt đối không viết "chấp nhận $H_0$" trong tự luận!).',
          predictionPrompt: {
            question: 'Khẳng định nào DIỄN GIẢI ĐÚNG về $p$-value $= 0.03$?',
            options: [
              'Xác suất H₀ đúng chỉ còn là 3%',
              'Nếu H₀ thực sự đúng, có 3% cơ hội gặp ngẫu nhiên dữ liệu cực đoan cỡ mẫu hiện tại hoặc hơn',
            ],
            revealNote:
              'Tuyệt đối đừng nhầm $P(\\text{Dữ liệu} \\mid H_0)$ thành $P(H_0 \\mid \\text{Dữ liệu})$! Câu thứ hai là định nghĩa chuẩn chấm điểm của toàn bộ bài giảng Tuần 10.',
          },
          workbench: {
            kind: 'stats-inference',
            title: 'Khám phá Đuôi p-value trên Đường cong Kiểm định',
            statsPreset: { mode: 'hypothesis' },
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Nhà máy tuyên bố tuổi thọ bóng đèn trung bình bằng $1000$ giờ, kỹ sư nghi ngờ bóng đèn kém hơn ($< 1000$). Cặp giả thuyết đúng là gì?',
            options: [
              {
                id: 'a',
                label: '$H_0: \\mu = 1000 \\quad;\\quad H_a: \\mu < 1000$',
                explanation:
                  'Chuẩn xác! $H_0$ luôn chứa dấu $=$, còn $H_a$ thể hiện nghi vấn kém hơn ($<$) — kiểm định 1 đuôi trái.',
              },
              {
                id: 'b',
                label: '$H_0: \\bar{x} = 1000 \\quad;\\quad H_a: \\bar{x} < 1000$',
                explanation:
                  'Bẫy ký hiệu cực phổ biến! Giả thuyết luôn đặt trên tham số tổng thể $\\mu$, KHÔNG đặt trên thống kê mẫu $\\bar{x}$!',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'mat1052-5-2',
      moduleId: 'mat1052-mod-5',
      orderLabel: 'Bài 5.2',
      title: 'Sai lầm Loại I (α), Loại II (β) & Lực Kiểm định (Power)',
      subtitle: 'Tuần 10 · Ma trận quyết định 2×2 và cách tăng Power khi thiết kế thử nghiệm',
      slideRange: 'Tuan10.pdf (tr. 91–112)',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'mat1052-5-2-s1',
          phaseLabel: 'Khám phá',
          title: 'Đánh đổi giữa α và β — Làm sao vừa giảm sai cả hai phía?',
          narrative:
            '- **Sai lầm Loại I ($\\alpha$)**: Bác bỏ $H_0$ trong khi thực tế $H_0$ đúng (Bắt nhầm người vô tội).\n- **Sai lầm Loại II ($\\beta$)**: Không bác bỏ $H_0$ trong khi thực tế $H_a$ đúng (Bỏ lọt tội phạm / bỏ lỡ thuốc thật).\n- **Lực kiểm định (Power $= 1 - \\beta$)**: Khả năng phát hiện đúng hiệu ứng có thật.\n\nHãy chuyển sang tab **Sai lầm α / β** ở khung bên phải! Với cùng một cỡ mẫu, giảm $\\alpha$ xuống sẽ đẩy $\\beta$ tăng lên. Cách tốt nhất để tăng Power mà không đánh đổi $\\alpha$ là **tăng cỡ mẫu $n$**.',
          workbench: {
            kind: 'stats-inference',
            title: 'Mô phỏng Đánh đổi α, β và Lực kiểm định Power',
            statsPreset: { mode: 'power' },
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Một nghiên cứu thuốc mới giữ nguyên $n$ và giảm mức ý nghĩa $\\alpha$ từ $0.05$ xuống $0.01$. Điều gì xảy ra với $\\beta$ và Power?',
            options: [
              {
                id: 'a',
                label: 'β tăng lên và Power (1 - β) giảm xuống',
                explanation:
                  'Chính xác! Siết chặt tiêu chuẩn buộc tội ($\\alpha$ nhỏ đi) làm tăng nguy cơ bỏ sót thuốc hiệu quả thật ($\\beta$ lớn hơn).',
              },
              {
                id: 'b',
                label: 'Cả α lẫn β đều cùng giảm xuống',
                explanation:
                  'Khi $n$ cố định, giảm $\\alpha$ luôn đẩy $\\beta$ tăng theo chiều ngược lại.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'mat1052-5-3',
      moduleId: 'mat1052-mod-5',
      orderLabel: 'Bài 5.3',
      title: 'Kiểm định Một Trung bình (Z-test vs t-test) — Dầu thực vật UET',
      subtitle: 'Tuần 11 · Tránh bẫy mức ý nghĩa α = 0.01 vs 0.05 bằng số liệu Bài 1 Tuần 11',
      slideRange: 'Tuan11.pdf (tr. 1–35)',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'mat1052-5-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Bài 1 Tuần 11: Nhiệt độ nóng chảy dầu thực vật hydro hóa',
          narrative:
            'Với giả thuyết $H_0: \\mu = \\mu_0$:\n\n- Nếu **biết trước $\\sigma$**: dùng thống kê chuẩn $z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}$.\n- Nếu **chưa biết $\\sigma$**: dùng thống kê $t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}$ với bậc tự do $df = n - 1$.',
          workedExamples: [
            {
              id: 'ex-5-3-oil',
              title: 'Bài 1 Tuan11_filebaitap: Dầu thực vật (n = 16, x̄ = 94.32, σ = 1.20)',
              problemStatement:
                'Kiểm định $H_0: \\mu = 95$ vs $H_1: \\mu \\neq 95$ ở mức ý nghĩa $\\alpha = 0.01$, biết tổng thể chuẩn với $\\sigma = 1.20$ và $n = 16, \\bar{x} = 94.32$.',
              steps: [
                {
                  label: 'Chọn phép kiểm định',
                  markdownLatex: 'Vì đã biết $\\sigma = 1.20$ và dữ liệu chuẩn, chọn **Z-test 1 mẫu 2 đuôi**.',
                },
                {
                  label: 'Tính sai số chuẩn SE',
                  markdownLatex: '$SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{1.20}{\\sqrt{16}} = 0.30$.',
                },
                {
                  label: 'Tính thống kê z và kết luận',
                  markdownLatex: '$z = \\frac{94.32 - 95}{0.30} = \\frac{-0.68}{0.30} \\approx -2.2667$. Ở mức $\\alpha = 0.01$, $|z| = 2.267 < z_{0.005} = 2.576$ ($p \\approx 0.0234 > 0.01$) nên **chưa đủ bằng chứng bác bỏ $H_0$**.',
                },
              ],
              conclusion: 'z ≈ -2.2667, p ≈ 0.0234 > 0.01 ⇒ Chưa đủ cơ sở bác bỏ H₀.',
            },
          ],
          workbench: {
            kind: 'stats-inference',
            title: 'Thử chạy Dữ liệu Bài 1 Tuần 11 trên Lab Kiểm định',
            statsPreset: { mode: 'hypothesis' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Từ Bài 1 Tuần 11 ($\\bar{x} = 94.32,\\; \\mu_0 = 95,\\; \\sigma = 1.20,\\; n = 16$), nhập giá trị thống kê kiểm định $z$ (giữ dấu âm, làm tròn 2–4 chữ số thập phân):',
            targetValue: -2.2667,
            tolerance: 0.03,
            precision: 4,
            solutionLatex: 'z = \\frac{94.32 - 95}{1.20 / \\sqrt{16}} = \\frac{-0.68}{0.30} \\approx -2.2667',
            solutionSummary: 'Thống kê z ≈ -2.2667.',
            commonMistakeHints: [
              {
                wrongValue: 2.2667,
                tolerance: 0.05,
                coachMessage: 'Chú ý dấu! $\\bar{x} = 94.32 < \\mu_0 = 95$ nên $z = (\\bar{x} - \\mu_0)/SE$ phải mang dấu âm `-2.2667`!',
              },
              {
                wrongValue: -0.5667,
                tolerance: 0.05,
                coachMessage: 'Bạn vừa chia cho $\\sigma = 1.20$ mà quên chia cho $\\sqrt{n} = 4$ ở mẫu số!',
              },
            ],
            hints: ['Tính $SE = 1.20 / 4 = 0.30$, rồi lấy $(94.32 - 95) / 0.30$.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-5-4',
      moduleId: 'mat1052-mod-5',
      orderLabel: 'Bài 5.4',
      title: 'So sánh Hai Trung bình: Hai mẫu Độc lập vs Dữ liệu Ghép cặp',
      subtitle: 'Tuần 11 · Nhận biết Paired t-test (Before–After) để tránh sai công thức SE',
      slideRange: 'Tuan11.pdf (tr. 36–62)',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'mat1052-5-4-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Bước 0 tối quan trọng: Hai mẫu có ghép cặp từng cá thể không?',
          narrative:
            '- **Dữ liệu Ghép cặp (Paired)**: cùng một đối tượng đo 2 lần (Trước – Sau điều trị, Mắt trái – Mắt phải). **Quy về 1 mẫu hiệu số $d_i = X_{1i} - X_{2i}$** rồi chạy 1-sample $t$-test trên $\\bar{d}$ với $SE = \\frac{s_d}{\\sqrt{n}}$ và $df = n - 1$!\n- **Hai mẫu Độc lập (Two-sample Welch $t$-test)**: hai nhóm người/mẫu tách biệt hoàn toàn. Sai số chuẩn:\n\n$$SE(\\bar{X}_1 - \\bar{X}_2) = \\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}$$',
          workbench: {
            kind: 'stats-inference',
            title: 'So sánh Quy trình t-test 1 mẫu hiệu số dᵢ',
            statsPreset: { mode: 'hypothesis' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Đo nhịp tim 10 người trước và sau bài tập thư giãn ($n = 10$ cặp), thu được hiệu số trung bình $\\bar{d} = -6.0$ và độ lệch chuẩn của hiệu $s_d = 4.0$. Tính thống kê kiểm định $t = \\frac{\\bar{d} - 0}{s_d / \\sqrt{n}}$:',
            targetValue: -4.7434,
            tolerance: 0.05,
            precision: 3,
            solutionLatex: 't = \\frac{-6.0}{4.0 / \\sqrt{10}} = \\frac{-6.0}{1.2649} \\approx -4.743',
            solutionSummary: 'Với df = 9, |t| = 4.743 rất lớn (p < 0.002), cho thấy sự sụt giảm nhịp tim có ý nghĩa thống kê.',
            commonMistakeHints: [
              {
                wrongValue: 4.7434,
                tolerance: 0.08,
                coachMessage: 'Nhớ giữ dấu âm của $\\bar{d} = -6.0$ nhé!',
              },
            ],
            hints: ['Đây là mẫu ghép cặp: chỉ cần dùng công thức 1-mẫu trên $\\bar{d} = -6, s_d = 4, n = 10$.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-5-5',
      moduleId: 'mat1052-mod-5',
      orderLabel: 'Bài 5.5',
      title: 'Kiểm định Chi-bình phương (χ²): Phù hợp & Độc lập 2×2',
      subtitle: 'Tuần 11 · Tính tần số kỳ vọng Eᵢⱼ = RᵢCⱼ/N trên vụ án Kristen Gilbert',
      slideRange: 'Tuan11.pdf (tr. 63–93)',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'mat1052-5-5-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Từ Bảng chéo (Contingency Table) đến Thống kê χ²',
          narrative:
            'Để kiểm định xem hai biến phân loại (ví dụ: *Ca trực của y tá Gilbert* và *Tình trạng tử vong bệnh nhân*) có độc lập hay không:\n\n1. Tính tần số kỳ vọng ở ô $(i, j)$ nếu $H_0$ (độc lập) đúng: $E_{ij} = \\frac{\\text{Tổng hàng } i \\times \\text{Tổng cột } j}{N}$. (Điều kiện: mọi $E_{ij} \\ge 5$).\n2. Tính thống kê kiểm định: $\\chi^2 = \\sum \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}$ với bậc tự do $df = (r - 1)(c - 1)$.\n\nHãy thử xem tab **Kiểm định χ² 2×2** ngay bên phải với dữ liệu thực vụ Kristen Gilbert ($40, 217$ vs $34, 1350$) để thấy $\\chi^2$ vọt lên hơn $86$!',
          workbench: {
            kind: 'stats-inference',
            title: 'Bảng Tính χ² 2×2 — Dữ liệu Kristen Gilbert',
            statsPreset: { mode: 'chisq' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Trong một bảng tần số 2×2 có tổng cộng $N = 150$ quan sát, Tổng Hàng 1 là $60$ và Tổng Cột 1 là $50$. Tính **tần số kỳ vọng $E_{11}$** ở ô (1, 1) dưới giả thuyết độc lập $H_0$:',
            targetValue: 20,
            tolerance: 0.05,
            precision: 1,
            solutionLatex: 'E_{11} = \\frac{R_1 \\cdot C_1}{N} = \\frac{60 \\times 50}{150} = 20',
            solutionSummary: 'Nếu hai biến độc lập, ta kỳ vọng ô (1, 1) có 20 quan sát.',
            commonMistakeHints: [
              {
                wrongValue: 3000,
                tolerance: 10,
                coachMessage: 'Bạn mới nhân $60 \\times 50 = 3000$, đừng quên chia cho tổng cỡ mẫu $N = 150$!',
              },
            ],
            hints: ['Áp dụng $E_{11} = \\frac{\\text{Tổng hàng 1} \\times \\text{Tổng cột 1}}{N}$.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-5-6',
      moduleId: 'mat1052-mod-5',
      orderLabel: 'Bài 5.6',
      title: 'Khung Trình bày Tự luận Kiểm định 4 Bước Chuẩn Chấm UET',
      subtitle: 'Tổng hợp CLO3 · Mẫu bài làm đầy đủ để ăn trọn từng 0.25đ bài Tự luận cuối kỳ',
      slideRange: 'Tuan10–11.pdf',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'mat1052-5-6-s1',
          phaseLabel: 'Thực hành',
          title: 'Checklist 4 phần bắt buộc trên giấy thi Tự luận MAT1052',
          narrative:
            'Mọi bài kiểm định tự luận trên giấy thi UET đều chấm theo 4 ý tách điểm rõ ràng:\n\n1. **Bước 1 (Giả thuyết)**: Gọi rõ tham số tổng thể $\\mu$ (hoặc $p$), phát biểu $H_0$ (dấu $=$) và $H_a$.\n2. **Bước 2 (Phép kiểm định & Điều kiện)**: Nêu tên kiểm định ($Z$-test / $t$-test / $\\chi^2$) và lý do hợp lệ ($n \\ge 30$, tổng thể chuẩn, hay mọi $E_{ij} \\ge 5$).\n3. **Bước 3 (Tính toán)**: Viết đúng công thức, thay số tính $SE$, thống kê kiểm định ($z, t, \\chi^2$), nêu $df$ và so sánh với giá trị tới hạn hoặc $p$-value.\n4. **Bước 4 (Kết luận theo ngữ cảnh)**: Kết luận có hay chưa đủ bằng chứng bác bỏ $H_0$ ở mức $\\alpha$ **gắn với câu chuyện thực tế của đề bài**.',
          workedExamples: [
            {
              id: 'ex-5-6-full',
              title: 'Bài mẫu Trọn điểm 2.5/2.5 Tự luận Kiểm định 1 Trung bình',
              problemStatement:
                'Một xưởng cho rằng thời gian xử lý trung bình là $100$ giây. Đo ngẫu nhiên $n = 25$ lần được $\\bar{x} = 105$ giây, $s = 10$ giây (chưa biết $\\sigma$, phân phối xấp xỉ chuẩn). Với $\\alpha = 0.05$, có bằng chứng thời gian thực khác $100$ giây không? Biết $t_{0.025,\\; 24} = 2.064$.',
              steps: [
                {
                  label: 'Phát biểu giả thuyết',
                  markdownLatex: 'Gọi $\\mu$ là thời gian xử lý trung bình thật. Đặt $H_0: \\mu = 100$ và $H_a: \\mu \\neq 100$ (2 đuôi).',
                },
                {
                  label: 'Chọn kiểm định & điều kiện',
                  markdownLatex: 'Vì chưa biết $\\sigma$ và tổng thể xấp xỉ chuẩn, sử dụng **One-sample $t$-test** với $df = 25 - 1 = 24$.',
                },
                {
                  label: 'Tính thống kê & so sánh',
                  markdownLatex: '$SE = \\frac{10}{\\sqrt{25}} = 2 \\implies t = \\frac{105 - 100}{2} = 2.50$. Vì $|t| = 2.50 > t_{0.025,\\; 24} = 2.064$ (và $p \\approx 0.0196 < 0.05$).',
                },
                {
                  label: 'Kết luận theo ngữ cảnh',
                  markdownLatex: 'Bác bỏ $H_0$. Ở mức ý nghĩa $5\\%$, có đủ bằng chứng thống kê cho thấy thời gian xử lý trung bình khác $100$ giây.',
                },
              ],
              conclusion: 't = 2.50 > 2.064 ⇒ Bác bỏ H₀ ở mức α = 0.05.',
            },
          ],
          workbench: {
            kind: 'stats-inference',
            title: 'Đối chiếu ngay kết quả Kiểm định 4 bước (μ₀=100, x̄=105, s=10, n=25)',
            statsPreset: { mode: 'hypothesis' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Tính giá trị thống kê kiểm định $t$ trong bài mẫu trên ($\\bar{x} = 105, \\mu_0 = 100, s = 10, n = 25$):',
            targetValue: 2.5,
            tolerance: 0.02,
            precision: 2,
            solutionLatex: 't = \\frac{105 - 100}{10 / \\sqrt{25}} = \\frac{5}{2} = 2.5',
            solutionSummary: 'Thống kê kiểm định t = 2.50 (vượt ngưỡng tới hạn 2.064).',
            commonMistakeHints: [
              {
                wrongValue: 0.5,
                tolerance: 0.05,
                coachMessage: 'Bạn vừa lấy $(105 - 100)/10 = 0.5$ mà quên chia $s$ cho $\\sqrt{25} = 5$!',
              },
            ],
            hints: ['Tính $SE = s / \\sqrt{n} = 10 / 5 = 2$, rồi tính $(105 - 100) / 2$.'],
          },
        },
      ],
    },
  ],
};
