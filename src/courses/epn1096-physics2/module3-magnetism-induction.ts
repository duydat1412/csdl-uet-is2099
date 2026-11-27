import { ModuleSpec } from '../../domain/types';
import { EPN_FARADAY, EPN_LONG_WIRE, EPN_LORENTZ, EPN_RL_TRANSIENT } from './presets';

export const EPN1096_MODULE_3: ModuleSpec = {
  id: 'epn-m3',
  order: 3,
  title: 'Chặng 3 · Từ trường & Cảm ứng điện từ (Ch. 7–10)',
  sourceFile: 'Slide Tuần 05–06 (Ch. 7–10) · BaiTapTuan5.pdf · FileBaiTapTuan6.pdf',
  description:
    'Lực từ Lorentz theo dấu điện tích, từ trường dây dẫn dòng điện (Biot–Savart và Ampère đúng đối xứng), định luật Faraday–Lenz giữ dấu theo pháp tuyến và hiện tượng tự cảm - quá độ RL.',
  lessons: [
    {
      id: 'epn-l3-1',
      moduleId: 'epn-m3',
      orderLabel: '3.1',
      title: 'Lực Lorentz & Bán kính quỹ đạo theo dấu q',
      subtitle: 'Ch. 7 · Tích có hướng F = q(v × B) và kiểm tra chiều uốn cong khi q đổi dấu',
      slideRange: 'Slide Tuần 05 (Ch. 7) & BaiTapTuan5.pdf',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'epn-l3-1-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Quy tắc bàn tay phải thường bị ngược nếu quên hạt mang điện âm',
          narrative:
            'Với hạt mang điện chuyển động vận tốc $\\vec{v} = v_x \\hat{i}$ trong từ trường $\\vec{B} = B_z \\hat{k}$, lực từ là $\\vec{F} = q(\\vec{v} \\times \\vec{B})$.\n\nDo $\\hat{i} \\times \\hat{k} = -\\hat{j}$, thành phần lực luôn là $F_y = -q v_x B_z$. Khi **điện tích âm** ($q < 0$) và $v_x, B_z > 0$, lực hướng theo $+y$ (ngược hoàn toàn so với điện tích dương!). Khi $q B_z = 0$ nhưng $v_x \\ne 0$, lực bằng $0$ và hạt đi thẳng.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Bẫy công thức độ lớn vs vectơ có dấu',
              body: 'Độ lớn $|q v B|$ không cho biết chiều lệch. Luôn thế cả dấu của $q$, $v_x$ và $B_z$ vào $F_y = -q v_x B_z$; riêng bán kính quỹ đạo tròn $R = \\frac{m|v_x|}{|q B_z|}$ luôn dương.',
              slideSource: 'Slide Tuần 05 (Ch. 7)',
            },
          ],
        },
        {
          id: 'epn-l3-1-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Hạt q = -2 µC bay theo +x trong B_z = 0.5 T',
          narrative:
            'Đổi $\\mu\\mathrm{C} \\to 10^{-6}\\,\\mathrm{C}$ và kiểm tra lần lượt hai yếu tố: dấu của tích $-q v_x B_z$ và độ lớn bán kính $R$.',
          workedExamples: [
            {
              id: 'epn-we-3-1',
              title: 'Ví dụ mẫu · Tính F_y cho q = -2 µC, v_x = 3 m/s, B_z = 0.5 T',
              problemStatement:
                'Một hạt khối lượng $m = 1\\,\\mathrm{g}$ mang điện $q = -2\\,\\mu\\mathrm{C}$ bay vào từ trường đều $B_z = 0.5\\,\\mathrm{T}$ với vận tốc đầu $v_x = 3\\,\\mathrm{m/s}$. Xác định lực $F_y$ và dạng quỹ đạo.',
              steps: [
                {
                  label: 'Bước 1 · Tính lực Lorentz có dấu',
                  markdownLatex:
                    '$F_y = -(-2\\times 10^{-6})(3)(0.5) = +3\\times 10^{-6}\\,\\mathrm{N} = +3\\,\\mu\\mathrm{N}$ (hướng theo $+y$).',
                },
                {
                  label: 'Bước 2 · Dạng quỹ đạo và bán kính',
                  markdownLatex:
                    'Vì $\\vec{v} \\perp \\vec{B}$, hạt chuyển động tròn với $R = \\frac{m |v_x|}{|q B_z|} = \\frac{10^{-3}\\times 3}{2\\times 10^{-6}\\times 0.5} = 3000\\,\\mathrm{m}$.',
                },
              ],
              conclusion: '$F_y = +3\\,\\mu\\mathrm{N}$, quỹ đạo cong tròn bán kính $3000\\,\\mathrm{m}$.',
            },
          ],
          workbench: {
            kind: 'physics-electromagnetism',
            title: 'Lab Điện từ · Lực Lorentz',
            caption: 'Đổi dấu q từ âm sang dương để quan sát lực F_y đổi chiều.',
            physicsPreset: EPN_LORENTZ,
          },
        },
        {
          id: 'epn-l3-1-s3',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra dấu lực Lorentz F_y theo hệ trục Oxyz',
          narrative:
            'Nhập giá trị có dấu của thành phần lực từ $F_y$ (theo $\\mu\\mathrm{N}$) ứng với preset $q = -2\\,\\mu\\mathrm{C}, v_x = 3\\,\\mathrm{m/s}, B_z = 0.5\\,\\mathrm{T}$.',
          workbench: {
            kind: 'physics-electromagnetism',
            title: 'Lab Điện từ · Lorentz có dấu',
            physicsPreset: EPN_LORENTZ,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Tính thành phần lực từ $F_y$ tác dụng lên hạt $q = -2\\,\\mu\\mathrm{C}$ với $v_x = 3\\,\\mathrm{m/s}, B_z = 0.5\\,\\mathrm{T}$ (đơn vị $\\mu\\mathrm{N}$):',
            targetValue: 3,
            tolerance: 0.05,
            unitLabel: 'µN',
            precision: 1,
            solutionLatex: 'F_y = -q v_x B_z = -(-2\\,\\mu\\text{C})(3)(0.5) = +3\\,\\mu\\text{N}',
            solutionSummary:
              'Tích $\\hat{i}\\times\\hat{k} = -\\hat{j}$ kết hợp với điện tích âm $q < 0$ làm lực hướng theo $+y$ ($+3\\,\\mu\\mathrm{N}$).',
            commonMistakeHints: [
              {
                wrongValue: -3,
                tolerance: 0.05,
                coachMessage:
                  'Bạn đang bị thiếu một dấu trừ: hoặc từ $q < 0$, hoặc từ $\\hat{i} \\times \\hat{k} = -\\hat{j}$. Hai dấu trừ triệt tiêu cho $+3\\,\\mu\\mathrm{N}$.',
              },
            ],
            hints: [
              'Dùng $F_y = -q v_x B_z$ theo đúng quy ước trục đã gắn trên Lab.',
              'Giữ nguyên $q = -2$ theo đơn vị $\\mu\\mathrm{C}$ sẽ ra thẳng $\\mu\\mathrm{N}$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l3-2',
      moduleId: 'epn-m3',
      orderLabel: '3.2',
      title: 'Từ trường dòng điện: Biot–Savart & Định luật Ampère',
      subtitle: 'Ch. 8 · Dây thẳng dài B = μ₀I/(2πr), ống dây lý tưởng và điều kiện đối xứng Ampère',
      slideRange: 'Slide Tuần 05 (Ch. 8) & BaiTapTuan5.pdf',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'epn-l3-2-s1',
          phaseLabel: 'Khám phá',
          title: 'Khi nào dùng tích phân Biot–Savart, khi nào dùng vòng Ampère?',
          narrative:
            'Định luật Ampère $\\oint \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{xuyên}}$ tương tự Gauss cho từ trường: luôn đúng nhưng chỉ giúp giải nhanh $B$ khi dòng điện có **đối xứng trụ, phẳng hoặc ống dây/xuyến dài**.\n\nVới đoạn dây hữu hạn hay tâm cung tròn, phải dùng Biot–Savart $d\\vec{B} = \\frac{\\mu_0 I}{4\\pi}\\frac{d\\vec{\\ell}\\times\\hat{r}}{r^2}$.',
          callouts: [
            {
              kind: 'definition',
              title: 'Ba cấu hình từ trường cơ bản Ch. 8',
              body: '1) Dây thẳng vô hạn: $B = \\frac{\\mu_0 I}{2\\pi r}$. 2) Tâm vòng tròn bán kính $R$: $B = \\frac{\\mu_0 I}{2R}$. 3) Lòng ống dây dài $n$ vòng/m: $B = \\mu_0 n I$.',
              slideSource: 'Slide Tuần 05 (Ch. 8)',
            },
          ],
        },
        {
          id: 'epn-l3-2-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Cảm ứng từ quanh dây thẳng dài mang dòng 5 A',
          narrative:
            'Chú ý mẫu số là $2\\pi r$ (từ tích phân toàn dây vô hạn hoặc chu vi vòng Ampère $2\\pi r$), không nhầm với $4\\pi r$ hay $2r$ của vòng tròn.',
          workedExamples: [
            {
              id: 'epn-we-3-2',
              title: 'Ví dụ mẫu · Tính B ở khoảng cách r = 0.1 m quanh dây I = 5 A',
              problemStatement:
                'Một dây dẫn thẳng rất dài mang dòng điện không đổi $I = 5\\,\\mathrm{A}$. Tính độ lớn cảm ứng từ $B_\\varphi$ tại điểm cách trục dây $r = 0.1\\,\\mathrm{m}$.',
              steps: [
                {
                  label: 'Bước 1 · Chọn đường cong Ampère đồng tâm bán kính r',
                  markdownLatex:
                    'Trên đường tròn bán kính $r$, $\\vec{B}$ tiếp tuyến có độ lớn đều: $B(2\\pi r) = \\mu_0 I$.',
                },
                {
                  label: 'Bước 2 · Thay số hệ SI',
                  markdownLatex:
                    '$B_\\varphi = \\frac{\\mu_0 I}{2\\pi r} = \\frac{1.256637\\times 10^{-6} \\times 5}{2\\pi \\times 0.1} \\approx 1.000\\times 10^{-5}\\,\\mathrm{T} = 10.00\\,\\mu\\mathrm{T}$.',
                },
              ],
              conclusion: '$B_\\varphi \\approx 10.00\\,\\mu\\mathrm{T}$ (1 µT = $10^{-6}\\,\\mathrm{T}$).',
            },
          ],
          workbench: {
            kind: 'physics-electromagnetism',
            title: 'Lab Điện từ · Dây thẳng dài',
            physicsPreset: EPN_LONG_WIRE,
          },
        },
        {
          id: 'epn-l3-2-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính cảm ứng từ theo đơn vị µT',
          narrative:
            'Đối chiếu kết quả Lab dây thẳng dài ($I = 5\\,\\mathrm{A}, r = 0.1\\,\\mathrm{m}$) và đổi chính xác từ Tesla sang microtesla ($\\mu\\mathrm{T}$).',
          workbench: {
            kind: 'physics-electromagnetism',
            title: 'Lab Điện từ · Cảm ứng từ dây thẳng',
            physicsPreset: EPN_LONG_WIRE,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Dây thẳng dài mang dòng $I = 5\\,\\mathrm{A}$. Nhập cảm ứng từ $B_\\varphi$ tại $r = 0.1\\,\\mathrm{m}$ theo đơn vị $\\mu\\mathrm{T}$ (làm tròn 2 chữ số):',
            targetValue: 10,
            tolerance: 0.05,
            unitLabel: 'µT',
            precision: 2,
            solutionLatex: 'B_\\varphi = \\frac{\\mu_0 I}{2\\pi r} \\approx 10.00\\,\\mu\\text{T}',
            solutionSummary:
              '$B_\\varphi \\approx 1.00\\times 10^{-5}\\,\\mathrm{T} = 10.00\\,\\mu\\mathrm{T}$.',
            commonMistakeHints: [
              {
                wrongValue: 5,
                tolerance: 0.2,
                coachMessage: 'Nhớ mẫu số của dây thẳng vô hạn là $2\\pi r$, không phải $4\\pi r$.',
              },
            ],
            hints: [
              'Đổi $1\\,\\mathrm{T} = 10^6\\,\\mu\\mathrm{T}$.',
              'Dùng $\\mu_0/(2\\pi) \\approx 2\\times 10^{-7}\\,\\mathrm{T\\cdot m/A}$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l3-3',
      moduleId: 'epn-m3',
      orderLabel: '3.3',
      title: 'Định luật Faraday–Lenz & Dấu của từ thông',
      subtitle: 'Ch. 9 · Suất điện động E = -N ΔΦ/Δt theo pháp tuyến cố định',
      slideRange: 'Slide Tuần 06 (Ch. 9) & FileBaiTapTuan6.pdf',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'epn-l3-3-s1',
          phaseLabel: 'Vấn đề',
          title: 'Dấu trừ trong định luật Lenz có ý nghĩa vật lí gì khi tính số?',
          narrative:
            'Định luật Faraday–Lenz $\\mathcal{E} = -N \\frac{\\Delta\\Phi}{\\Delta t}$ quy định chiều suất điện động cảm ứng chống lại nguyên nhân sinh ra nó.\n\nKhi đã chọn một vectơ pháp tuyến dương $\\hat{n}$ cố định cho mặt khung, từ thông tăng ($\\Delta\\Phi > 0$) bắt buộc sinh ra $\\mathcal{E} < 0$ (chống lại sự tăng của từ thông theo chiều nắm tay phải của $\\hat{n}$).',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Lấy trị tuyệt đối khi đề hỏi suất điện động có dấu',
              body: 'Trong đề tự luận UET, nếu bài đã chọn chiều pháp tuyến dương, luôn ghi đủ dấu của $\\Delta\\Phi = \\Phi_{\\text{cuối}} - \\Phi_{\\text{đầu}}$ và dấu của $\\mathcal{E}$.',
              slideSource: 'Slide Tuần 06 (Ch. 9)',
            },
          ],
        },
        {
          id: 'epn-l3-3-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Khung N = 10 vòng khi từ thông tăng 0.02 → 0.05 Wb',
          narrative:
            'Dự đoán nhanh dấu của $\\mathcal{E}$ trước khi mở mô phỏng Faraday–Lenz trong Lab Điện từ.',
          workedExamples: [
            {
              id: 'epn-we-3-3',
              title: 'Ví dụ mẫu · Tính ℰ với N = 10, Φ: 0.02 → 0.05 Wb trong 0.1 s',
              problemStatement:
                'Một cuộn dây $N = 10$ vòng đặt cố định; từ thông qua mỗi vòng theo pháp tuyến dương biến thiên đều từ $0.02\\,\\mathrm{Wb}$ lên $0.05\\,\\mathrm{Wb}$ trong $0.1\\,\\mathrm{s}$. Tính $\\mathcal{E}$.',
              steps: [
                {
                  label: 'Bước 1 · Độ biến thiên từ thông qua 1 vòng',
                  markdownLatex: '$\\Delta\\Phi = 0.05 - 0.02 = +0.03\\,\\mathrm{Wb}$.',
                },
                {
                  label: 'Bước 2 · Áp dụng Faraday–Lenz có dấu',
                  markdownLatex: '$\\mathcal{E} = -N\\frac{\\Delta\\Phi}{\\Delta t} = -10 \\times \\frac{0.03}{0.1} = -3\\,\\mathrm{V}$.',
                },
              ],
              conclusion: '$\\mathcal{E} = -3\\,\\mathrm{V}$ theo quy ước pháp tuyến dương.',
            },
          ],
          predictionPrompt: {
            question:
              'Khi từ thông qua $N = 10$ vòng **tăng** từ $0.02\\,\\mathrm{Wb}$ lên $0.05\\,\\mathrm{Wb}$ trong $0.1\\,\\mathrm{s}$ (dọc pháp tuyến dương), suất điện động $\\mathcal{E}$ bằng bao nhiêu?',
            options: [
              '-3 V (dấu âm chống lại độ tăng từ thông)',
              '+3 V (từ thông tăng nên E dương)',
            ],
            revealNote:
              'Đúng là -3 V! Vì ΔΦ = +0.03 Wb > 0 nên E = -N ΔΦ/Δt mang dấu âm.',
          },
          workbench: {
            kind: 'physics-electromagnetism',
            title: 'Lab Điện từ · Faraday–Lenz có dấu',
            caption: 'Thử đảo chiều biến thiên Φ₂ < Φ₁ để quan sát dấu của ℰ đổi chiều.',
            physicsPreset: EPN_FARADAY,
            revealAfterPrediction: true,
          },
        },
        {
          id: 'epn-l3-3-s3',
          phaseLabel: 'Thực hành',
          title: 'Kiểm chứng suất điện động cảm ứng giữ dấu',
          narrative:
            'Nhập giá trị suất điện động cảm ứng $\\mathcal{E}$ (kèm dấu) ứng với bài toán $N = 10$ vòng, $\\Phi: 0.02 \\to 0.05\\,\\mathrm{Wb}$ trong $0.1\\,\\mathrm{s}$.',
          workbench: {
            kind: 'physics-electromagnetism',
            title: 'Lab Điện từ · Thực hành Faraday',
            physicsPreset: EPN_FARADAY,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Tính suất điện động cảm ứng $\\mathcal{E}$ theo quy ước pháp tuyến dương (đơn vị $\\mathrm{V}$, có dấu):',
            targetValue: -3,
            tolerance: 0.05,
            unitLabel: 'V',
            precision: 1,
            solutionLatex: '\\mathcal{E} = -N\\frac{\\Phi_2 - \\Phi_1}{\\Delta t} = -10\\cdot\\frac{0.05 - 0.02}{0.1} = -3\\,\\text{V}',
            solutionSummary:
              'Từ thông dương tăng làm $\\mathcal{E} = -3\\,\\mathrm{V}$ theo chiều quy ước pháp tuyến dương.',
            commonMistakeHints: [
              {
                wrongValue: 3,
                tolerance: 0.05,
                coachMessage:
                  'Bạn đang bỏ dấu trừ định luật Lenz trong $\\mathcal{E} = -N\\Delta\\Phi/\\Delta t$. Đáp số có dấu phải là $-3\\,\\mathrm{V}$.',
              },
            ],
            hints: [
              'Tính $\\Delta\\Phi = \\Phi_{\\text{cuối}} - \\Phi_{\\text{đầu}} = +0.03\\,\\mathrm{Wb}$.',
              'Nhớ nhân với $-N / \\Delta t$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l3-4',
      moduleId: 'epn-m3',
      orderLabel: '3.4',
      title: 'Tự cảm, Năng lượng từ trường & Quá độ RL',
      subtitle: 'Ch. 10 · Hằng số thời gian τ = L/R, năng lượng W_L = ½LI² và điều kiện đầu i(0⁺)',
      slideRange: 'Slide Tuần 06 (Ch. 10) & FileBaiTapTuan6.pdf',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'epn-l3-4-s1',
          phaseLabel: 'Khám phá',
          title: 'Dòng điện qua cuộn cảm không thể nhảy vọt tại thời điểm đóng khóa',
          narrative:
            'Trong mạch RL ($V_s$ nối tiếp $R, L$), cuộn cảm chống lại sự biến thiên dòng đột ngột: ngay sau đóng khóa ($t = 0^+$), dòng giữ liên tục $i(0^+) = i(0^-)$, còn toàn bộ điện áp đặt lên cuộn cảm $v_L(0^+) = V_s - i(0^+)R$.\n\nHằng số thời gian là $\\tau = L/R$ (lưu ý ngược tỉ lệ với $R$ so với $\\tau = RC$!).',
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Quá độ dòng và áp tự cảm RL',
            physicsPreset: EPN_RL_TRANSIENT,
          },
        },
        {
          id: 'epn-l3-4-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Mạch RL với R = 10 Ω, L = 0.5 H, V_s = 20 V',
          narrative:
            'Ở trạng thái xác lập ($t \\gg \\tau$), cuộn cảm lý tưởng trở thành dây nối ngắn mạch ($v_L = 0$), dòng đạt $I_\\infty = V_s / R$ và năng lượng từ trường tích trữ là $W_L = \\frac{1}{2} L I_\\infty^2$.',
          workedExamples: [
            {
              id: 'epn-we-3-4',
              title: 'Ví dụ mẫu · Tính τ, i(τ) và v_L(τ) khi I₀ = 0',
              problemStatement:
                'Đóng khóa mạch gồm $V_s = 20\\,\\mathrm{V}, R = 10\\,\\Omega, L = 0.5\\,\\mathrm{H}$ với dòng ban đầu $I_0 = 0$. Tính hằng số $\\tau$, dòng điện và điện áp tự cảm tại $t = \\tau$, cùng năng lượng xác lập $W_L$.',
              steps: [
                {
                  label: 'Bước 1 · Hằng số thời gian và dòng tại t = τ',
                  markdownLatex:
                    '$\\tau = \\frac{L}{R} = \\frac{0.5}{10} = 0.05\\,\\mathrm{s}$; $I_\\infty = \\frac{20}{10} = 2\\,\\mathrm{A} \\Rightarrow i(0.05) = 2(1 - e^{-1}) \\approx 1.2642\\,\\mathrm{A}$.',
                },
                {
                  label: 'Bước 2 · Điện áp tự cảm và năng lượng xác lập',
                  markdownLatex:
                    '$v_L(0.05) = V_s - i R = 20 e^{-1} \\approx 7.3576\\,\\mathrm{V}$; $W_L(\\infty) = \\frac{1}{2}(0.5)(2^2) = 1.0\\,\\mathrm{J}$.',
                },
              ],
              conclusion: '$\\tau = 0.05\\,\\mathrm{s}$, $v_L(\\tau) \\approx 7.36\\,\\mathrm{V}$, $W_L(\\infty) = 1.0\\,\\mathrm{J}$.',
            },
          ],
        },
        {
          id: 'epn-l3-4-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính điện áp trên cuộn cảm v_L(t) tại t = 0.05 s',
          narrative:
            'Đối chiếu đường cong quá độ RL ở Lab bên phải để xác định $v_L(t)$ tại $t = \\tau = 0.05\\,\\mathrm{s}$.',
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Quá độ RL',
            physicsPreset: EPN_RL_TRANSIENT,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Với $R = 10\\,\\Omega, L = 0.5\\,\\mathrm{H}, V_s = 20\\,\\mathrm{V}, I_0 = 0$, nhập điện áp tự cảm $v_L$ tại $t = 0.05\\,\\mathrm{s}$ (đơn vị $\\mathrm{V}$, làm tròn 2 chữ số):',
            targetValue: 7.36,
            tolerance: 0.00495,
            unitLabel: 'V',
            precision: 2,
            solutionLatex: 'v_L(\\tau) = V_s e^{-1} = 20 e^{-1} \\approx 7.36\\,\\text{V}',
            solutionSummary:
              'Tại $t = \\tau = 0.05\\,\\mathrm{s}$, điện áp trên điện trở là $12.64\\,\\mathrm{V}$, phần còn lại $v_L = 7.36\\,\\mathrm{V}$ đặt lên cuộn cảm.',
            commonMistakeHints: [
              {
                wrongValue: 12.64,
                tolerance: 0.05,
                coachMessage:
                  '$12.64\\,\\mathrm{V}$ là điện áp trên điện trở $i R$, còn đề hỏi điện áp trên cuộn cảm $v_L = V_s - i R$.',
              },
            ],
            hints: [
              'Tính $\\tau = L/R = 0.05\\,\\mathrm{s}$, suy ra $t/\\tau = 1$.',
              'Dùng $v_L(t) = (V_s - I_0 R)e^{-t/\\tau}$.',
            ],
          },
        },
      ],
    },
  ],
};
