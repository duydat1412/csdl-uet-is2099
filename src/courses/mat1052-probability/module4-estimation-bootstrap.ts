import { ModuleSpec } from '../../domain/types';

export const MAT1052_MODULE_4: ModuleSpec = {
  id: 'mat1052-mod-4',
  order: 4,
  title: 'Ước lượng Tham số, Khoảng Tin cậy & Bootstrap',
  sourceFile: 'Tuan09–10.pdf · CLO3 (40%)',
  description:
    'Phân biệt Tham số vs Thống kê, thành thạo Khoảng tin cậy Z & Student-t cho Trung bình/Tỷ lệ, tính cỡ mẫu tối thiểu và nắm trực giác Bootstrap tái lấy mẫu.',
  lessons: [
    {
      id: 'mat1052-4-1',
      moduleId: 'mat1052-mod-4',
      orderLabel: 'Bài 4.1',
      title: 'Từ Tổng thể Đến Mẫu & Sai số Chuẩn (Standard Error)',
      subtitle: 'Tuần 09 · Phân biệt θ vs θ̂ và công thức SE(p̂) cho vi mạch / tỷ lệ',
      slideRange: 'Tuan9.pdf (tr. 1–35)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'mat1052-4-1-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Tham số (hằng số ẩn) vs Thống kê (biến ngẫu nhiên từ mẫu)',
          narrative:
            'Trong suy diễn thống kê, **tham số tổng thể** ($\\mu, \\sigma, p$) là con số cố định nhưng chưa biết. Ta dùng **ước lượng điểm** tính từ mẫu ($\\bar{x}, s, \\hat{p}$) để đoán nó.\n\nĐộ dao động ngẫu nhiên giữa các mẫu khác nhau được đo bằng **Sai số chuẩn (SE)**:\n\n$$SE(\\bar{X}) = \\frac{s}{\\sqrt{n}} \\qquad SE(\\hat{p}) = \\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}}$$',
          workedExamples: [
            {
              id: 'ex-4-1-chips',
              title: 'Bài 1 Tuần 09: Kiểm soát chất lượng 212 vi mạch',
              problemStatement: 'Kỹ sư chọn ngẫu nhiên $n = 212$ vi mạch và thấy $27$ chiếc bị lỗi nghiêm trọng. Tìm $\\hat{p}$ và $SE(\\hat{p})$.',
              steps: [
                {
                  label: 'Ước lượng điểm tỷ lệ lỗi',
                  markdownLatex: '$\\hat{p} = \\frac{27}{212} \\approx 0.1274$.',
                },
                {
                  label: 'Tính Sai số chuẩn SE(p̂)',
                  markdownLatex: '$SE(\\hat{p}) = \\sqrt{\\frac{0.1274(1 - 0.1274)}{212}} \\approx 0.0229$.',
                },
              ],
              conclusion: 'p̂ ≈ 0.1274; SE(p̂) ≈ 0.0229.',
            },
          ],
          workbench: {
            kind: 'stats-inference',
            title: 'Khám phá Độ rộng Phân phối Lấy mẫu',
            statsPreset: { mode: 'ci' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Với $n = 212$ vi mạch và $27$ chiếc bị lỗi ($\\hat{p} \\approx 0.1274$), hãy nhập giá trị Sai số chuẩn $SE(\\hat{p})$ (làm tròn 4 chữ số thập phân):',
            targetValue: 0.0229,
            tolerance: 0.0015,
            precision: 4,
            solutionLatex: 'SE(\\hat{p}) = \\sqrt{\\frac{0.1274 \\times 0.8726}{212}} \\approx 0.0229',
            solutionSummary: 'SE(p̂) ≈ 0.0229 (~2.29%).',
            commonMistakeHints: [
              {
                wrongValue: 0.1274,
                tolerance: 0.01,
                coachMessage: '0.1274 mới là tỷ lệ mẫu $\\hat{p}$. Hãy thay vào công thức $\\sqrt{\\hat{p}(1-\\hat{p})/n}$.',
              },
            ],
            hints: ['Tính $\\hat{p} = 27/212 \\approx 0.1274$ trước, sau đó thế vào $\\sqrt{\\hat{p}(1-\\hat{p})/212}$.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-4-2',
      moduleId: 'mat1052-mod-4',
      orderLabel: 'Bài 4.2',
      title: 'Khoảng Tin cậy Ước lượng Trung bình ($Z$ vs Student-$t$)',
      subtitle: 'Tuần 09 · Chọn đúng phân vị tới hạn và diễn giải chuẩn 95% trên đề thi',
      slideRange: 'Tuan9.pdf (tr. 36–70)',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'mat1052-4-2-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Khi nào dùng Z, khi nào bắt buộc dùng t với (n - 1) bậc tự do?',
          narrative:
            'Khoảng tin cậy $(1-\\alpha)$ cho trung bình tổng thể $\\mu$ có dạng:\n\n$$\\bar{x} \\pm t_{\\alpha/2,\\; n-1} \\cdot \\frac{s}{\\sqrt{n}} \\quad (\\text{khi chưa biết } \\sigma)$$\n\nChỉ khi đề bài cho rõ **độ lệch chuẩn tổng thể $\\sigma$ đã biết** (hoặc cỡ mẫu rất lớn), ta mới dùng $z_{\\alpha/2}$. Nếu chỉ đo được $s$ từ mẫu nhỏ, đuôi Student-$t$ dày hơn giúp khoảng tin cậy rộng hơn và an toàn hơn!',
          predictionPrompt: {
            question: 'Câu trắc nghiệm hay gài bẫy: Khoảng tin cậy 95% thu được là $[48.2,\\; 53.8]$ có nghĩa là gì?',
            options: [
              'Có xác suất 95% để tham số cố định μ rơi vào khoảng [48.2, 53.8]',
              'Theo quy trình lấy mẫu lặp lại nhiều lần, khoảng 95% các khoảng dựng được sẽ phủ trúng giá trị thật μ',
            ],
            revealNote:
              'Bấm thử **"Khoảng Tin cậy"** ở Bàn thực hành bên phải: $\\mu$ cố định không ngẫu nhiên, chính các khoảng tin cậy (vạch xanh/hổ phách) mới nhảy ngẫu nhiên quanh $\\mu$!',
          },
          workbench: {
            kind: 'stats-inference',
            title: 'Mô phỏng 20 Khoảng Tin cậy Phủ Tham số Thật μ',
            statsPreset: { mode: 'ci' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Mẫu $n = 16$ quan sát từ phân phối chuẩn cho $\\bar{x} = 100,\\; s = 8$ (chưa biết $\\sigma$). Cho $t_{0.025,\\; 15} = 2.131$. Tính **Sai số biên (Margin of Error)** $ME = t_{\\alpha/2} \\cdot \\frac{s}{\\sqrt{n}}$ ở độ tin cậy 95%:',
            targetValue: 4.262,
            tolerance: 0.05,
            precision: 3,
            solutionLatex: 'ME = t_{0.025, 15} \\cdot \\frac{s}{\\sqrt{n}} = 2.131 \\cdot \\frac{8}{\\sqrt{16}} = 2.131 \\times 2 = 4.262',
            solutionSummary: 'Khoảng tin cậy 95% sẽ là 100 ± 4.262 = [95.738, 104.262].',
            commonMistakeHints: [
              {
                wrongValue: 3.92,
                tolerance: 0.1,
                coachMessage: '3.92 là dùng nhầm $Z = 1.96$! Vì chưa biết $\\sigma$ và $n = 16$, đề đã cho $t_{0.025, 15} = 2.131$.',
              },
            ],
            hints: ['Tính $SE = 8 / \\sqrt{16} = 2$, sau đó nhân với $2.131$.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-4-3',
      moduleId: 'mat1052-mod-4',
      orderLabel: 'Bài 4.3',
      title: 'Khoảng Tin cậy Tỷ lệ & Tìm Cỡ mẫu Tối thiểu',
      subtitle: 'Tuần 09 · Bắt buộc làm tròn LÊN số nguyên gần nhất và dùng p̂ = 0.5 khi chưa biết trước',
      slideRange: 'Tuan9.pdf (tr. 71–97)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'mat1052-4-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Công thức Cỡ mẫu Tối thiểu cho Sai số biên mục tiêu ME',
          narrative:
            'Muốn ước lượng tỷ lệ $p$ với độ tin cậy $(1-\\alpha)$ và sai số biên không vượt quá $ME$ cho trước:\n\n$$n \\ge \\left(\\frac{z_{\\alpha/2}}{ME}\\right)^2 \\cdot p^*(1 - p^*)$$\n\n- Nếu chưa có ước lượng sơ bộ $p^*$, chọn trường hợp xấu nhất (tích $p^*(1-p^*)$ lớn nhất) là **$p^* = 0.5$** ($\\implies p^*(1-p^*) = 0.25$).\n- **Quy tắc bất di bất dịch**: Kết quả ra $600.25$ hay $600.01$ đều phải **làm tròn LÊN** thành $601$ để đảm bảo $ME$ không bị lố!',
          workbench: {
            kind: 'stats-inference',
            title: 'Khám phá Cỡ mẫu n và Độ hẹp Khoảng Tin cậy',
            statsPreset: { mode: 'ci' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Cần điều tra tỷ lệ ủng hộ với độ tin cậy 95% ($z_{0.025} = 1.96$) và sai số biên tối đa $ME = 0.04$ (chưa có khảo sát trước nên dùng $p^* = 0.5$). Tìm cỡ mẫu tối thiểu $n$ (số nguyên):',
            targetValue: 601,
            tolerance: 0.5,
            precision: 0,
            solutionLatex: 'n \\ge \\left(\\frac{1.96}{0.04}\\right)^2 \\times 0.25 = 49^2 \\times 0.25 = 600.25 \\implies n_{\\min} = 601',
            solutionSummary: 'Phải khảo sát ít nhất 601 người (làm tròn lên từ 600.25).',
            commonMistakeHints: [
              {
                wrongValue: 600,
                tolerance: 0.2,
                coachMessage: 'Bẫy làm tròn! $600.25$ nếu làm tròn xuống $600$ thì sai số sẽ vượt nhẹ quá $0.04$. Phải làm tròn LÊN thành $601$!',
              },
            ],
            hints: ['Tính $(1.96 / 0.04)^2 \\times 0.5 \\times 0.5 = 600.25$, rồi làm tròn lên.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-4-4',
      moduleId: 'mat1052-mod-4',
      orderLabel: 'Bài 4.4',
      title: 'Lấy mẫu lại Bootstrap & So sánh Công thức Giải tích',
      subtitle: 'Tuần 10 · Lấy mẫu có hoàn lại cỡ n từ chính mẫu gốc để dựng phân phối bootstrap',
      slideRange: 'Tuan10.pdf (tr. 1–42)',
      estimatedMinutes: 10,
      steps: [
        {
          id: 'mat1052-4-4-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Quy trình 3 bước Bootstrap (Tuần 10)',
          narrative:
            'Khi muốn ước lượng khoảng tin cậy cho **trung vị (Median)**, **IQR** hoặc mẫu bị lệch mà chưa có công thức phân phối chuẩn đơn giản, **Bootstrap** cho phép máy tính tái sử dụng chính mẫu gốc cỡ $n$:\n\n1. Rút ngẫu nhiên **có hoàn lại** đúng **$n$** phần tử từ mẫu gốc ban đầu để tạo 1 mẫu bootstrap.\n2. Tính thống kê cần quan tâm (trung bình hoặc trung vị) trên mẫu bootstrap đó.\n3. Lặp lại $B = 1.000$ lần rồi lấy bách phân vị $2.5\\%$ và $97.5\\%$ làm Khoảng tin cậy 95% Bootstrap.',
          workbench: {
            kind: 'stats-distribution',
            title: 'So sánh Trực giác Phân phối Lấy mẫu & CLT',
            statsPreset: { family: 'clt' },
          },
          challenge: {
            type: 'quiz',
            prompt: 'Một sinh viên lấy mẫu gốc có $n = 25$ phần tử, rồi rút mẫu bootstrap KHÔNG hoàn lại gồm 25 phần tử. Kết quả sẽ bị sao?',
            options: [
              {
                id: 'a',
                label: 'Mọi mẫu lặp đều y hệt nhau nên độ biến thiên bằng 0 (vô nghĩa)!',
                explanation:
                  'Chính xác (Bài 1 · Tuan10_filebaitap)! Nếu rút đủ $n$ từ $n$ mà không hoàn lại, bạn chỉ hoán vị lại đúng $n$ số cũ. Bắt buộc phải lấy **có hoàn lại**.',
              },
              {
                id: 'b',
                label: 'Kết quả vẫn chính xác hơn cả lấy mẫu có hoàn lại',
                explanation:
                  'Rút không hoàn lại đúng $n$ phần tử cho ra 100% cùng một tập giá trị, khiến phương sai giữa các lần lặp triệt tiêu bằng 0.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
  ],
};
