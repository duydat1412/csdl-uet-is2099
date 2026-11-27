import { ModuleSpec } from '../../domain/types';
import { EPN_PHOTOELECTRIC_ABOVE, EPN_PHOTOELECTRIC_UNDER } from './presets';

export const EPN1096_MODULE_6: ModuleSpec = {
  id: 'epn-m6',
  order: 6,
  title: 'Chặng 6 · Vật lí hiện đại & Lượng tử (Ch. 16–17)',
  sourceFile: 'Slide Tuần 14 (Ch. 16–17) · Tuan14.pdf (bài 38.10)',
  description:
    'Hiệu ứng quang điện và thế hãm, lượng tử ánh sáng (tia X hãm và dịch Compton), giả thuyết sóng vật chất de Broglie kèm kiểm tra phi tương đối tính và hệ thức bất định Heisenberg.',
  lessons: [
    {
      id: 'epn-l6-1',
      moduleId: 'epn-m6',
      orderLabel: '6.1',
      title: 'Hiệu ứng quang điện, Ngưỡng & Thế hãm',
      subtitle: 'Ch. 16 · Đổi đơn vị eV ↔ J, điều kiện hf ≥ A và phương trình Einstein',
      slideRange: 'Slide Tuần 14 (Ch. 16) & Tuan14.pdf (tr. 1, mẫu bài 38.10)',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'epn-l6-1-s1',
          phaseLabel: 'Vấn đề',
          title: 'Tăng cường độ chùm sáng có làm electron bật ra khi dưới ngưỡng?',
          narrative:
            'Trong hiệu ứng quang điện (Ch. 16, mẫu bài `38.10` trong `Tuan14.pdf`), mỗi electron hấp thụ **một photon** mang năng lượng $E = hf = hc/\\lambda$. Nếu $E < A$ (công thoát), tăng độ sáng chùm tia cũng **không** tạo ra quang electron. Khi $E \\ge A$, động năng cực đại là $K_{\\max} = E - A = e V_h$.',
          predictionPrompt: {
            question:
              'Chiếu photon có năng lượng $2\\,\\mathrm{eV}$ vào kim loại có công thoát $A = 3\\,\\mathrm{eV}$. Nếu tăng cường độ sáng lên gấp 100 lần, động năng cực đại $K_{\\max}$ bằng bao nhiêu?',
            options: [
              'Không phát xạ electron (K_max không tồn tại)',
              'Electron vẫn bật ra nhờ tích lũy 100 photon',
            ],
            revealNote:
              'Chính xác! Vì 2 eV < 3 eV (dưới ngưỡng), mỗi photon đều không đủ thắng công thoát nên không có quang electron phát xạ.',
          },
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Quang điện dưới ngưỡng (2 eV < 3 eV)',
            physicsPreset: EPN_PHOTOELECTRIC_UNDER,
            revealAfterPrediction: true,
          },
        },
        {
          id: 'epn-l6-1-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · So sánh 2 eV (< A) và 5 eV (> A) với A = 3 eV',
          narrative:
            'Khi năng lượng đã quy về **eV**, giá trị số của động năng cực đại (tính bằng eV) bằng đúng giá trị số của thế hãm $V_h$ (tính bằng Volt) vì $1\\,\\mathrm{eV} = e \\cdot 1\\,\\mathrm{V}$.',
          workedExamples: [
            {
              id: 'epn-we-6-1',
              title: 'Ví dụ mẫu · Photon 5 eV chiếu vào kim loại công thoát A = 3 eV',
              problemStatement:
                'Chiếu lần lượt photon $2\\,\\mathrm{eV}$ và $5\\,\\mathrm{eV}$ lên bản kim loại có công thoát $A = 3\\,\\mathrm{eV}$. Xác định khả năng phát xạ và thế hãm $V_h$.',
              steps: [
                {
                  label: 'Bước 1 · Trường hợp 2 eV < 3 eV',
                  markdownLatex: 'Vì $hf < A$, không có electron thoát ra.',
                },
                {
                  label: 'Bước 2 · Trường hợp 5 eV ≥ 3 eV',
                  markdownLatex:
                    '$K_{\\max} = hf - A = 5 - 3 = 2\\,\\mathrm{eV} \\Rightarrow V_h = \\frac{K_{\\max}}{e} = 2\\,\\mathrm{V}$.',
                },
              ],
              conclusion:
                'Với $2\\,\\mathrm{eV}$ không phát xạ; với $5\\,\\mathrm{eV}$ có $K_{\\max} = 2\\,\\mathrm{eV}$ và $V_h = 2\\,\\mathrm{V}$.',
            },
          ],
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Quang điện trên ngưỡng (5 eV > 3 eV)',
            physicsPreset: EPN_PHOTOELECTRIC_ABOVE,
          },
        },
        {
          id: 'epn-l6-1-s3',
          phaseLabel: 'Thực hành',
          title: 'Xác định hiệu điện thế hãm V_h từ photon 5 eV',
          narrative:
            'Sử dụng Lab Quang điện bên phải ($E_{\\text{photon}} = 5\\,\\mathrm{eV}, A = 3\\,\\mathrm{eV}$) và kiểm chứng hiệu điện thế hãm $V_h$.',
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Thế hãm quang điện',
            physicsPreset: EPN_PHOTOELECTRIC_ABOVE,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Chiếu photon $5\\,\\mathrm{eV}$ vào kim loại có công thoát $A = 3\\,\\mathrm{eV}$. Tính hiệu điện thế hãm $V_h$ (đơn vị $\\mathrm{V}$):',
            targetValue: 2,
            tolerance: 0.02,
            unitLabel: 'V',
            precision: 2,
            solutionLatex: 'V_h = \\frac{hf - A}{e} = \\frac{(5 - 3)\\,\\text{eV}}{e} = 2\\,\\text{V}',
            solutionSummary: 'Động năng cực đại là $2\\,\\mathrm{eV}$, tương ứng thế hãm $V_h = 2\\,\\mathrm{V}$.',
            commonMistakeHints: [
              {
                wrongValue: 5,
                tolerance: 0.1,
                coachMessage: 'Nhớ trừ công thoát $A = 3\\,\\mathrm{eV}$ trong $K_{\\max} = hf - A$ trước khi chia cho $e$.',
              },
            ],
            hints: [
              'Tính $K_{\\max} = E_{\\text{photon}} - A$ theo $\\mathrm{eV}$.',
              'Dùng $V_h\\text{ (V)} = K_{\\max}\\text{ (eV)}$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l6-2',
      moduleId: 'epn-m6',
      orderLabel: '6.2',
      title: 'Photon, Giới hạn bước sóng tia X & Tán xạ Compton',
      subtitle: 'Ch. 16 · Bước sóng cắt tia X λ_min = hc/(eU) và độ dịch bước sóng Compton',
      slideRange: 'Slide Tuần 14 (Ch. 16) & Tuan14.pdf',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'epn-l6-2-s1',
          phaseLabel: 'Khám phá',
          title: 'Bức xạ hãm tia X và va chạm đàn hồi photon–electron',
          narrative:
            'Hai hiện tượng khẳng định bản chất hạt của ánh sáng bên cạnh quang điện là:\n1) **Bước sóng ngắn nhất của tia X hãm** khi electron được tăng tốc qua hiệu điện thế $U$ nhường toàn bộ động năng $eU$ cho 1 photon: $\\lambda_{\\min} = \\frac{hc}{eU}$.\n2) **Tán xạ Compton**: photon tán xạ góc $\\theta$ có bước sóng tăng thêm $\\Delta\\lambda = \\lambda\' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)$, trong đó bước sóng Compton $\\lambda_C = \\frac{h}{m_e c} \\approx 2.4263\\,\\mathrm{pm}$ **không phụ thuộc** bước sóng tới.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Đổi nhầm pm (10⁻¹² m) với nm (10⁻⁹ m)',
              body: 'Bước sóng tia X và độ dịch Compton thường nằm ở thang picômét ($1\\,\\mathrm{pm} = 10^{-12}\\,\\mathrm{m}$). Đọc kỹ đơn vị câu hỏi trước khi nộp đáp số.',
              slideSource: 'Slide Tuần 14 (Ch. 16)',
            },
          ],
        },
        {
          id: 'epn-l6-2-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Tính bước sóng Compton và tia X hãm ở 50 kV',
          narrative:
            'Dùng tích hằng số chuẩn $hc = 6.62607015\\times 10^{-34} \\times 299\\,792\\,458 \\approx 1.98644586\\times 10^{-25}\\,\\mathrm{J\\cdot m}$.',
          workedExamples: [
            {
              id: 'epn-we-6-2',
              title: 'Ví dụ mẫu · Ống tia X U = 50 kV và Compton ở góc tán xạ 90°',
              problemStatement:
                'Tính bước sóng ngắn nhất $\\lambda_{\\min}$ của ống tia X hoạt động ở hiệu điện thế $U = 50\\,\\mathrm{kV}$, và độ dịch bước sóng Compton ở góc $\\theta = 90^\\circ$.',
              steps: [
                {
                  label: 'Bước 1 · Tia X hãm',
                  markdownLatex:
                    '$\\lambda_{\\min} = \\frac{hc}{e U} = \\frac{1.986446\\times 10^{-25}}{1.602177\\times 10^{-19} \\times 50\\,000} \\approx 2.4797\\times 10^{-11}\\,\\mathrm{m} \\approx 24.80\\,\\mathrm{pm}$.',
                },
                {
                  label: 'Bước 2 · Độ dịch Compton tại θ = 90°',
                  markdownLatex:
                    '$\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos 90^\\circ) = 2.4263\\,\\mathrm{pm}$.',
                },
              ],
              conclusion: '$\\lambda_{\\min} \\approx 24.80\\,\\mathrm{pm}$ và $\\Delta\\lambda(90^\\circ) \\approx 2.43\\,\\mathrm{pm}$.',
            },
          ],
        },
        {
          id: 'epn-l6-2-s3',
          phaseLabel: 'Thực hành',
          title: 'Tự tính bước sóng cắt λ_min của ống tia X',
          narrative:
            'Thực hành tính trực tiếp $\\lambda_{\\min}$ bằng $\\mathrm{pm}$ cho ống phát tia X $U = 50\\,\\mathrm{kV}$ ở khung kiểm tra độc lập bên phải.',
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Ống tia X làm việc ở $U = 50\\,\\mathrm{kV}$. Tính bước sóng nhỏ nhất $\\lambda_{\\min}$ (đơn vị $\\mathrm{pm}$, làm tròn $2$ chữ số):',
            targetValue: 24.8,
            tolerance: 0.05,
            unitLabel: 'pm',
            precision: 2,
            solutionLatex: '\\lambda_{\\min} = \\frac{hc}{e U} \\approx 24.80\\,\\text{pm}',
            solutionSummary:
              'Thay $U = 5\\times 10^4\\,\\mathrm{V}$ vào $\\frac{hc}{eU}$ thu được $2.4797\\times 10^{-11}\\,\\mathrm{m} \\approx 24.80\\,\\mathrm{pm}$.',
            commonMistakeHints: [
              {
                wrongValue: 0.0248,
                tolerance: 0.005,
                coachMessage:
                  '$0.0248$ là kết quả theo **nm**, còn ô này yêu cầu đổi sang **pm** ($1\\,\\mathrm{nm} = 1000\\,\\mathrm{pm}$).',
              },
            ],
            hints: [
              'Đổi $50\\,\\mathrm{kV} = 50\\,000\\,\\mathrm{V}$.',
              'Tính $\\lambda_{\\min}$ theo mét rồi nhân $10^{12}$ để ra $\\mathrm{pm}$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l6-3',
      moduleId: 'epn-m6',
      orderLabel: '6.3',
      title: 'Bước sóng de Broglie & Kiểm tra gần đúng phi tương đối tính',
      subtitle: 'Ch. 17 · λ = h/p với p = √(2mK) khi K ≪ m c²',
      slideRange: 'Slide Tuần 14 (Ch. 17) & Tuan14.pdf',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'epn-l6-3-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Trước khi dùng p = √(2mK), phải kiểm tra K có nhỏ hơn nhiều mc² hay không',
          narrative:
            'Theo giả thuyết de Broglie (Ch. 17), mọi hạt có động lượng $p$ đều liên kết với bước sóng $\\lambda = h / p$.\n\nNếu động năng $K \\ll m c^2$ (với electron, $m_e c^2 \\approx 511\\,\\mathrm{keV}$), có thể dùng gần đúng phi tương đối tính $p = \\sqrt{2 m K}$. Ngược lại, khi $K$ cỡ vài chục keV trở lên hoặc gần $mc^2$, buộc phải dùng $p c = \\sqrt{K^2 + 2 K m c^2}$.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Tuyệt đối không dùng λ = hc/E của photon cho hạt có khối lượng nghỉ!',
              body: 'Photon không có khối lượng nghỉ ($E = pc \\Rightarrow \\lambda = hc/E$), còn electron có $m_e > 0$ nên $p = \\sqrt{2 m_e K} \\ne E/c$.',
              slideSource: 'Slide Tuần 14 (Ch. 17)',
            },
          ],
        },
        {
          id: 'epn-l6-3-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Electron tăng tốc qua U = 100 V',
          narrative:
            'Với $U = 100\\,\\mathrm{V}$, động năng $K = 100\\,\\mathrm{eV} \\ll 511\\,000\\,\\mathrm{eV}$ ($K/(m_e c^2) < 2\\times 10^{-4}$), nên gần đúng phi tương đối tính chính xác tới 4 chữ số.',
          workedExamples: [
            {
              id: 'epn-we-6-3',
              title: 'Ví dụ mẫu · Tính bước sóng de Broglie của electron với K = 100 eV',
              problemStatement:
                'Một electron ($m_e = 9.1093837\\times 10^{-31}\\,\\mathrm{kg}$) được gia tốc từ trạng thái nghỉ qua hiệu điện thế $U = 100\\,\\mathrm{V}$. Kiểm tra điều kiện phi tương đối tính và tính $\\lambda$.',
              steps: [
                {
                  label: 'Bước 1 · Kiểm tra điều kiện gần đúng',
                  markdownLatex: '$K = 100\\,\\mathrm{eV} \\ll m_e c^2 \\approx 511\\,\\mathrm{keV}$ $\\Rightarrow$ dùng $p = \\sqrt{2 m_e K}$ hợp lệ.',
                },
                {
                  label: 'Bước 2 · Tính động lượng và bước sóng',
                  markdownLatex:
                    '$\\lambda = \\frac{h}{\\sqrt{2 m_e e U}} \\approx 1.2264\\times 10^{-10}\\,\\mathrm{m} \\approx 0.1226\\,\\mathrm{nm}$.',
                },
              ],
              conclusion: '$\\lambda \\approx 0.1226\\,\\mathrm{nm}$ (cỡ kích thước khoảng cách mạng tinh thể!).',
            },
          ],
        },
        {
          id: 'epn-l6-3-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính bước sóng de Broglie của electron ở 100 V',
          narrative:
            'Kiểm tra lại kết quả $\\lambda$ theo nanômét ($\mathrm{nm}$) ở ô bài tập độc lập bên phải.',
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Electron được gia tốc qua $U = 100\\,\\mathrm{V}$ ($m_e = 9.1093837\\times 10^{-31}\\,\\mathrm{kg}$). Tính bước sóng de Broglie theo $\\mathrm{nm}$ (làm tròn $4$ chữ số):',
            targetValue: 0.1226,
            tolerance: 0.001,
            unitLabel: 'nm',
            precision: 4,
            solutionLatex: '\\lambda = \\frac{h}{\\sqrt{2 m_e e U}} \\approx 0.1226\\,\\text{nm}',
            solutionSummary:
              'Đổi $1.2264\\times 10^{-10}\\,\\mathrm{m}$ sang nanômét được $0.1226\\,\\mathrm{nm}$.',
            commonMistakeHints: [
              {
                wrongValue: 12.4,
                tolerance: 0.2,
                coachMessage:
                  '$12.4\\,\\mathrm{nm}$ là bước sóng của **photon** có năng lượng $100\\,\\mathrm{eV}$ ($hc/E$), không phải bước sóng de Broglie của electron!',
              },
            ],
            hints: [
              'Kiểm tra $K = 100\\,\\mathrm{eV} = 1.6021766\\times 10^{-17}\\,\\mathrm{J}$.',
              'Tính $p = \\sqrt{2 m_e K}$ rồi chia $h/p$ và nhân $10^9$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l6-4',
      moduleId: 'epn-m6',
      orderLabel: '6.4',
      title: 'Hệ thức bất định Heisenberg & Điều kiện áp dụng',
      subtitle: 'Ch. 17 · Cận dưới Δx Δp_x ≥ ħ/2, ΔE Δt ≥ ħ/2 và kiểm tra thang lượng tử',
      slideRange: 'Slide Tuần 14 (Ch. 17) & Tuan14.pdf',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'epn-l6-4-s1',
          phaseLabel: 'Khám phá',
          title: 'Hệ thức bất định không phải do dụng cụ kém chính xác',
          narrative:
            'Giới hạn $\\Delta x \\, \\Delta p_x \\ge \\frac{\\hbar}{2}$ (với $\\hbar = \\frac{h}{2\\pi} \\approx 1.05457\\times 10^{-34}\\,\\mathrm{J\\cdot s}$) là tính chất sóng nội tại của trạng thái lượng tử: thu hẹp miền tọa độ $\\Delta x$ tất yếu mở rộng phổ động lượng $\\Delta p_x$.\n\nLưu ý hệ số $\\frac{\\hbar}{2} = \\frac{h}{4\\pi}$ trong chuẩn hiện đại (một số bài ước lượng bậc độ lớn dùng $\\sim h$ hay $\\sim \\hbar$, đề UET luôn chỉ rõ dùng cận chuẩn $\\hbar/2$).',
          callouts: [
            {
              kind: 'definition',
              title: 'Kiểm tra sau khi tìm Δp_min',
              body: 'Từ cận dưới $\\Delta p_{\\min} = \\frac{\\hbar}{2\\Delta x}$, nếu tính tốc độ đặc trưng $v_{\\min} = \\Delta p_{\\min}/m$ mà ra $\\ge 0.1 c$, hệ bước vào vùng tương đối tính (ví dụ nhốt electron trong hạt nhân $\\Delta x \\sim 10^{-14}\\,\\mathrm{m}$).',
              slideSource: 'Slide Tuần 14 (Ch. 17)',
            },
          ],
        },
        {
          id: 'epn-l6-4-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Electron định vị trong vùng Δx = 0.1 nm',
          narrative:
            'Với kích thước nguyên tử $\\Delta x = 0.1\\,\\mathrm{nm} = 10^{-10}\\,\\mathrm{m}$, tính $\\Delta p_{\\min} = \\frac{h}{4\\pi \\Delta x}$ và đối chiếu tốc độ tương ứng.',
          workedExamples: [
            {
              id: 'epn-we-6-4',
              title: 'Ví dụ mẫu · Ước lượng độ bất định động lượng khi Δx = 0.1 nm',
              problemStatement:
                'Một electron bị giới hạn trong khoảng không gian $\\Delta x = 0.1\\,\\mathrm{nm}$. Tính độ bất định động lượng tối thiểu $\\Delta p_{\\min}$ theo cận $\\Delta x \\, \\Delta p_x \\ge \\hbar/2$.',
              steps: [
                {
                  label: 'Bước 1 · Tính ħ/2',
                  markdownLatex:
                    '$\\frac{\\hbar}{2} = \\frac{h}{4\\pi} = \\frac{6.62607015\\times 10^{-34}}{4\\pi} \\approx 5.2729\\times 10^{-35}\\,\\mathrm{J\\cdot s}$.',
                },
                {
                  label: 'Bước 2 · Chia cho Δx = 10⁻¹⁰ m',
                  markdownLatex:
                    '$\\Delta p_{\\min} = \\frac{5.2729\\times 10^{-35}}{10^{-10}} \\approx 5.27\\times 10^{-25}\\,\\mathrm{kg\\cdot m/s}$ ($v \\approx 5.79\\times 10^5\\,\\mathrm{m/s} \\ll c$).',
                },
              ],
              conclusion:
                '$\\Delta p_{\\min} \\approx 5.27\\times 10^{-25}\\,\\mathrm{kg\\cdot m/s}$; hạt vẫn nằm trong miền phi tương đối tính.',
            },
          ],
        },
        {
          id: 'epn-l6-4-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính cận dưới bất định động lượng theo thang 10⁻²⁵ kg·m/s',
          narrative:
            'Thực hành phép tính $\\Delta p_{\\min} = \\hbar/(2\\Delta x)$ với $\\Delta x = 0.1\\,\\mathrm{nm}$ tại khung bài tập bên phải.',
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Giam hạt trong vùng $\\Delta x = 0.1\\,\\mathrm{nm}$ theo cận $\\Delta x\\Delta p_x \\ge \\hbar/2$. Nhập hệ số $A$ của $\\Delta p_{\\min} = A \\times 10^{-25}\\,\\mathrm{kg\\cdot m/s}$ (làm tròn $2$ chữ số):',
            targetValue: 5.27,
            tolerance: 0.02,
            unitLabel: '×10⁻²⁵ kg·m/s',
            precision: 2,
            solutionLatex: '\\Delta p_{\\min} = \\frac{h}{4\\pi \\Delta x} = 5.2729\\times 10^{-25}\\,\\text{kg}\\cdot\\text{m/s}',
            solutionSummary:
              'Cận chuẩn $\\hbar/2 = h/(4\\pi)$ chia cho $10^{-10}\\,\\mathrm{m}$ cho hệ số $5.27$.',
            commonMistakeHints: [
              {
                wrongValue: 10.55,
                tolerance: 0.1,
                coachMessage:
                  '$10.55$ là giá trị của $\\hbar / \\Delta x$; đừng quên hệ số chia $2$ ở vế phải của $\\Delta x\\Delta p_x \\ge \\hbar/2$.',
              },
            ],
            hints: [
              'Tính $\\hbar / 2 = h / (4\\pi) \\approx 5.2729\\times 10^{-35}\\,\\mathrm{J\\cdot s}$.',
              'Chia cho $10^{-10}\\,\\mathrm{m}$ rồi tách lũy thừa $10^{-25}$.',
            ],
          },
        },
      ],
    },
  ],
};
