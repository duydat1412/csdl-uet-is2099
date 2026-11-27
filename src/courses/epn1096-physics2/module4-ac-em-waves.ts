import { ModuleSpec } from '../../domain/types';
import { EPN_PLANE_WAVE, EPN_RLC_NONRES, EPN_RLC_RESONANCE } from './presets';

export const EPN1096_MODULE_4: ModuleSpec = {
  id: 'epn-m4',
  order: 4,
  title: 'Chặng 4 · Dòng xoay chiều & Sóng điện từ (Ch. 11–12)',
  sourceFile: 'Slide Tuần 08–09 (Ch. 11–12) · FileBaiTapTuan8.pdf (bài 31.20) · Tuan9.pdf',
  description:
    'Biểu diễn pha - giá trị hiệu dụng RMS, tổng trở RLC nối tiếp, công suất - cộng hưởng - máy biến áp lý tưởng, và sóng phẳng điện từ chân không (E₀/B₀ = c, Poynting, áp suất bức xạ).',
  lessons: [
    {
      id: 'epn-l4-1',
      moduleId: 'epn-m4',
      orderLabel: '4.1',
      title: 'Pha, Giá trị hiệu dụng RMS & Tổng trở RLC nối tiếp',
      subtitle: 'Ch. 11 · Giản đồ vectơ pha và quy ước dấu tan φ = (X_L - X_C)/R',
      slideRange: 'Slide Tuần 08 (Ch. 11) & FileBaiTapTuan8.pdf (tr. 1, mẫu bài 31.20)',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'epn-l4-1-s1',
          phaseLabel: 'Vấn đề',
          title: 'Vì sao không được cộng đại số R + X_L + X_C để tìm tổng trở?',
          narrative:
            'Trong mạch RLC nối tiếp xoay chiều xác lập (Ch. 11, mẫu bài `31.20` trong `FileBaiTapTuan8.pdf`), điện áp trên $R$ cùng pha với dòng, trên $L$ **sớm pha** $+\\pi/2$ còn trên $C$ **trễ pha** $-\\pi/2$. Do đó $X_L$ và $X_C$ ngược chiều nhau trên trục ảo và vuông góc với $R$, tạo nên tổng trở $Z = \\sqrt{R^2 + (X_L - X_C)^2}$.\n\nĐồng thời luôn phân biệt biên độ cực đại $V_0$ với giá trị hiệu dụng $V_{\\mathrm{rms}} = V_0 / \\sqrt{2}$.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Nhầm peak với RMS hoặc quên nghịch đảo trong X_C',
              body: '$X_L = \\omega L$ tăng theo tần số, còn $X_C = \\frac{1}{\\omega C}$ tỉ lệ nghịch tần số (và $C$ thường cho theo $\\mu\\mathrm{F}$ hoặc $\\mathrm{mF}$). Luôn đổi $C$ về Farad trước khi tính $X_C$.',
              slideSource: 'Slide Tuần 08 (Ch. 11)',
            },
          ],
        },
        {
          id: 'epn-l4-1-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Mạch 3-4-5 khi X_L > X_C',
          narrative:
            'Với $\\omega = 100\\,\\mathrm{rad/s}$, $R = 30\\,\\Omega$, $L = 0.6\\,\\mathrm{H}$ ($X_L = 60\\,\\Omega$) và $C = 0.5\\,\\mathrm{mF}$ ($X_C = 20\\,\\Omega$), hiệu $X_L - X_C = 40\\,\\Omega$ lập bộ Pytago $30^2 + 40^2 = 50^2$.',
          workedExamples: [
            {
              id: 'epn-we-4-1',
              title: 'Ví dụ mẫu · Tính Z, I_rms và góc pha φ (u so với i)',
              problemStatement:
                'Mắc nối tiếp $R = 30\\,\\Omega, L = 0.6\\,\\mathrm{H}, C = 0.5\\,\\mathrm{mF}$ vào nguồn $V_{\\mathrm{rms}} = 20\\,\\mathrm{V}$ có $f = \\frac{100}{2\\pi}\\,\\mathrm{Hz}$ ($\\omega = 100\\,\\mathrm{rad/s}$). Tính $Z$, $I_{\\mathrm{rms}}$ và độ lệch pha $\\varphi$.',
              steps: [
                {
                  label: 'Bước 1 · Cảm kháng và dung kháng',
                  markdownLatex:
                    '$X_L = 100 \\times 0.6 = 60\\,\\Omega$, $X_C = \\frac{1}{100 \\times 5\\times 10^{-4}} = 20\\,\\Omega$.',
                },
                {
                  label: 'Bước 2 · Tổng trở, dòng RMS và pha',
                  markdownLatex:
                    '$Z = \\sqrt{30^2 + (60-20)^2} = 50\\,\\Omega$; $I_{\\mathrm{rms}} = \\frac{20}{50} = 0.4\\,\\mathrm{A}$; $\\varphi = \\arctan(40/30) \\approx +0.927\\,\\mathrm{rad}$.',
                },
              ],
              conclusion:
                'Tổng trở $Z = 50\\,\\Omega$, dòng $I_{\\mathrm{rms}} = 0.4\\,\\mathrm{A}$, điện áp sớm pha hơn dòng $+53.1^\\circ$.',
            },
          ],
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · RLC lệch cộng hưởng',
            physicsPreset: EPN_RLC_NONRES,
          },
        },
        {
          id: 'epn-l4-1-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính tổng trở Z từ mạch RLC nối tiếp',
          narrative:
            'Từ dữ kiện ở Lab bên phải ($R = 30\\,\\Omega, L = 0.6\\,\\mathrm{H}, C = 0.5\\,\\mathrm{mF}, \\omega = 100\\,\\mathrm{rad/s}$), kiểm tra giá trị tổng trở $Z$.',
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Tính tổng trở Z',
            physicsPreset: EPN_RLC_NONRES,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Tính tổng trở $Z$ của mạch RLC có $R = 30\\,\\Omega, X_L = 60\\,\\Omega, X_C = 20\\,\\Omega$ (đơn vị $\\Omega$):',
            targetValue: 50,
            tolerance: 0.05,
            unitLabel: 'Ω',
            precision: 0,
            solutionLatex: 'Z = \\sqrt{30^2 + (60 - 20)^2} = \\sqrt{900 + 1600} = 50\\,\\Omega',
            solutionSummary:
              'Vì cảm kháng và dung kháng trừ nhau nên $X_L - X_C = 40\\,\\Omega$, ghép vuông góc với $R = 30\\,\\Omega$ cho $Z = 50\\,\\Omega$.',
            commonMistakeHints: [
              {
                wrongValue: 70,
                tolerance: 0.5,
                coachMessage:
                  'Không cộng đại số $30 + (60 - 20) = 70\\,\\Omega$; hai thành phần thuần trở và thuần kháng vuông pha nhau nên phải lấy căn bậc hai tổng bình phương.',
              },
            ],
            hints: [
              'Tính $X_L - X_C = 60 - 20 = 40\\,\\Omega$.',
              'Dùng $Z = \\sqrt{R^2 + (X_L - X_C)^2}$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l4-2',
      moduleId: 'epn-m4',
      orderLabel: '4.2',
      title: 'Công suất xoay chiều, Cộng hưởng & Máy biến áp lý tưởng',
      subtitle: 'Ch. 11 · P = V_rms I_rms cos φ, cực đại cộng hưởng X_L = X_C và tỉ số vòng máy biến áp',
      slideRange: 'Slide Tuần 08 (Ch. 11) & FileBaiTapTuan8.pdf',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'epn-l4-2-s1',
          phaseLabel: 'Khám phá',
          title: 'Điều kiện cộng hưởng và máy biến áp chỉ chạy với xoay chiều',
          narrative:
            'Công suất tiêu thụ trung bình trong mạch RLC chỉ tỏa nhiệt trên $R$: $P = I_{\\mathrm{rms}}^2 R = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\varphi$. Khi $\\omega = \\frac{1}{\\sqrt{LC}}$ ($X_L = X_C$), tổng trở đạt cực tiểu $Z = R$, $\\varphi = 0$ và công suất đạt cực đại $P = \\frac{V_{\\mathrm{rms}}^2}{R}$.\n\n**Máy biến áp lý tưởng** (không tổn hao, từ thông móc vòng hoàn toàn): $\\frac{V_2}{V_1} = \\frac{N_2}{N_1}$ và $V_1 I_1 = V_2 I_2$ — lưu ý biến áp đòi hỏi từ thông biến thiên ($d\\Phi/dt \\ne 0$), nên **không biến áp được cho dòng DC ổn định**.',
          callouts: [
            {
              kind: 'definition',
              title: 'Giả định máy biến áp lý tưởng',
              body: '1) Điện trở dây quấn bằng $0$. 2) Toàn bộ từ thông lõi thép móc vòng qua cả cuộn sơ cấp $N_1$ và thứ cấp $N_2$. 3) Không có dòng xoáy Foucault hay trễ từ.',
              slideSource: 'Slide Tuần 08 (Ch. 11)',
            },
          ],
        },
        {
          id: 'epn-l4-2-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Mạch cộng hưởng R = 10 Ω, L = 0.1 H, C = 1 mF',
          narrative:
            'Ở chế độ cộng hưởng với $R > 0$, mạch hoạt động như điện trở thuần ($\\varphi = 0, \\cos\\varphi = 1$). Trong trường hợp lý tưởng hóa $R = 0$ tại đúng cộng hưởng, $Z \\to 0$ là điểm kỳ dị cần nhận diện trước khi chia.',
          workedExamples: [
            {
              id: 'epn-we-4-2',
              title: 'Ví dụ mẫu · Tính ω, X_L, X_C, Z, I_rms và P tại cộng hưởng',
              problemStatement:
                'Mạch RLC có $R = 10\\,\\Omega, L = 0.1\\,\\mathrm{H}, C = 0.001\\,\\mathrm{F}$ đặt dưới $V_{\\mathrm{rms}} = 20\\,\\mathrm{V}$ ở tần số $f = \\frac{100}{2\\pi}\\,\\mathrm{Hz}$. Tính công suất $P$.',
              steps: [
                {
                  label: 'Bước 1 · Kiểm tra điều kiện cộng hưởng',
                  markdownLatex:
                    '$\\omega = 2\\pi f = 100\\,\\mathrm{rad/s} \\Rightarrow X_L = 10\\,\\Omega$, $X_C = \\frac{1}{100\\times 0.001} = 10\\,\\Omega$.',
                },
                {
                  label: 'Bước 2 · Tổng trở, dòng và công suất',
                  markdownLatex:
                    '$Z = R = 10\\,\\Omega$, $I_{\\mathrm{rms}} = \\frac{20}{10} = 2\\,\\mathrm{A}$, $P = I_{\\mathrm{rms}}^2 R = 4\\times 10 = 40\\,\\mathrm{W}$.',
                },
              ],
              conclusion: 'Mạch cộng hưởng tiêu thụ công suất $P = 40\\,\\mathrm{W}$.',
            },
          ],
          predictionPrompt: {
            question:
              'Khi mạch $R = 10\\,\\Omega, L = 0.1\\,\\mathrm{H}, C = 0.001\\,\\mathrm{F}$ đạt cộng hưởng ($X_L = X_C = 10\\,\\Omega$) với $V_{\\mathrm{rms}} = 20\\,\\mathrm{V}$, công suất tiêu thụ $P$ bằng bao nhiêu?',
            options: [
              '40 W (do Z = R = 10 Ω và I_rms = 2 A)',
              '20 W (do bị giảm một nửa bởi L và C)',
            ],
            revealNote:
              'Chính xác! Tại cộng hưởng X_L triệt tiêu X_C nên toàn mạch thuần trở Z = R, P = V_rms² / R = 40 W.',
          },
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Cộng hưởng RLC',
            caption: 'Thử đưa R về 0 ở đúng tần số này để thấy cảnh báo điểm kỳ dị Z ≈ 0.',
            physicsPreset: EPN_RLC_RESONANCE,
            revealAfterPrediction: true,
          },
        },
        {
          id: 'epn-l4-2-s3',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra công suất cộng hưởng trên mạch RLC',
          narrative:
            'Xác nhận giá trị công suất trung bình $P$ (theo $\\mathrm{W}$) tại trạng thái cộng hưởng của Lab bên phải.',
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Công suất cộng hưởng',
            physicsPreset: EPN_RLC_RESONANCE,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Với $R = 10\\,\\Omega, L = 0.1\\,\\mathrm{H}, C = 0.001\\,\\mathrm{F}, f = 100/(2\\pi)\\,\\mathrm{Hz}, V_{\\mathrm{rms}} = 20\\,\\mathrm{V}$, tính công suất trung bình $P$ (đơn vị $\\mathrm{W}$):',
            targetValue: 40,
            tolerance: 0.05,
            unitLabel: 'W',
            precision: 1,
            solutionLatex: 'P = I_{\\mathrm{rms}}^2 R = \\frac{V_{\\mathrm{rms}}^2}{R} = \\frac{20^2}{10} = 40\\,\\text{W}',
            solutionSummary:
              'Vì $X_L = X_C = 10\\,\\Omega$ nên $Z = R = 10\\,\\Omega$, dòng $I_{\\mathrm{rms}} = 2\\,\\mathrm{A}$ và $P = 40\\,\\mathrm{W}$.',
            commonMistakeHints: [
              {
                wrongValue: 80,
                tolerance: 0.5,
                coachMessage:
                  '$80\\,\\mathrm{W}$ xảy ra nếu bạn thay biên độ cực đại $V_0 = \\sqrt{2}\\,V_{\\mathrm{rms}}$ thay vì giá trị hiệu dụng $V_{\\mathrm{rms}} = 20\\,\\mathrm{V}$.',
              },
            ],
            hints: [
              'Kiểm tra $X_L$ và $X_C$ tại $\\omega = 100\\,\\mathrm{rad/s}$.',
              'Dùng $P = V_{\\mathrm{rms}}^2 / R$ khi cộng hưởng.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l4-3',
      moduleId: 'epn-m4',
      orderLabel: '4.3',
      title: 'Sóng phẳng điện từ trong chân không & Tam diện E, B, v',
      subtitle: 'Ch. 12 · Hướng truyền theo E × B và tỉ số biên độ E₀ = c B₀',
      slideRange: 'Slide Tuần 09 (Ch. 12) & Tuan9.pdf',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'epn-l4-3-s1',
          phaseLabel: 'Khám phá',
          title: 'E, B và chiều truyền sóng hợp thành bộ ba vuông góc thuận',
          narrative:
            'Trong sóng phẳng đơn sắc lan truyền trong chân không (Ch. 12), hai vectơ $\\vec{E}$ và $\\vec{B}$ luôn **cùng pha**, **vuông góc nhau** và cùng vuông góc với hướng truyền sóng sao cho vectơ Poynting $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})$ chỉ đúng chiều truyền.\n\nVề độ lớn tức thời lẫn biên độ: $E = c B$ với $c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}} = 299\\,792\\,458\\,\\mathrm{m/s}$.',
          callouts: [
            {
              kind: 'definition',
              title: 'Quy tắc chiều E × B',
              body: 'Ví dụ: nếu sóng truyền theo $+x$ và $\\vec{E}$ dọc $+y$ thì $\\vec{B}$ phải hướng theo $+z$ (vì $\\hat{j} \\times \\hat{k} = +\\hat{i}$). Nếu $\\vec{E}$ hướng $+z$ truyền theo $+x$ thì $\\vec{B}$ hướng $-y$.',
              slideSource: 'Slide Tuần 09 (Ch. 12)',
            },
          ],
        },
        {
          id: 'epn-l4-3-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Tính biên độ từ trường B₀ từ E₀ = 300 V/m',
          narrative:
            'Vì $c \\approx 3\\times 10^8\\,\\mathrm{m/s}$ rất lớn, biên độ từ trường $B_0 = E_0 / c$ thường nằm ở thang $\\mu\\mathrm{T}$ hoặc $\\mathrm{nT}$.',
          workedExamples: [
            {
              id: 'epn-we-4-3',
              title: 'Ví dụ mẫu · Sóng phẳng có E₀ = 300 V/m trong chân không',
              problemStatement:
                'Một sóng điện từ phẳng trong chân không có biên độ điện trường $E_0 = 300\\,\\mathrm{V/m}$. Tính biên độ cảm ứng từ $B_0$ theo $\\mu\\mathrm{T}$.',
              steps: [
                {
                  label: 'Bước 1 · Áp dụng E₀ = c B₀',
                  markdownLatex:
                    '$B_0 = \\frac{E_0}{c} = \\frac{300}{299\\,792\\,458} \\approx 1.000692\\times 10^{-6}\\,\\mathrm{T}$.',
                },
                {
                  label: 'Bước 2 · Đổi sang µT',
                  markdownLatex: '$B_0 \\approx 1.00\\,\\mu\\mathrm{T}$.',
                },
              ],
              conclusion: '$B_0 \\approx 1.00\\,\\mu\\mathrm{T}$.',
            },
          ],
          workbench: {
            kind: 'physics-electromagnetism',
            title: 'Lab Điện từ · Sóng phẳng EM',
            physicsPreset: EPN_PLANE_WAVE,
          },
        },
        {
          id: 'epn-l4-3-s3',
          phaseLabel: 'Thực hành',
          title: 'Tìm biên độ B₀ theo đơn vị µT',
          narrative:
            'Sử dụng Lab Sóng phẳng EM bên phải ($E_0 = 300\\,\\mathrm{V/m}$) để xác định chính xác $B_0$ theo $\\mu\\mathrm{T}$.',
          workbench: {
            kind: 'physics-electromagnetism',
            title: 'Lab Điện từ · Sóng phẳng EM',
            physicsPreset: EPN_PLANE_WAVE,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Với $E_0 = 300\\,\\mathrm{V/m}$ trong chân không ($c = 299\\,792\\,458\\,\\mathrm{m/s}$), tính biên độ $B_0$ theo $\\mu\\mathrm{T}$ (làm tròn 2 chữ số):',
            targetValue: 1,
            tolerance: 0.00495,
            unitLabel: 'µT',
            precision: 2,
            solutionLatex: 'B_0 = \\frac{300}{299792458} \\times 10^6 \\approx 1.00\\,\\mu\\text{T}',
            solutionSummary: '$B_0 = 1.00069\\,\\mu\\mathrm{T} \\approx 1.00\\,\\mu\\mathrm{T}$.',
            commonMistakeHints: [
              {
                wrongValue: 0.5,
                tolerance: 0.05,
                coachMessage: 'Quan hệ $B_0 = E_0 / c$ không có hệ số $1/2$ (hệ số $1/2$ chỉ nằm ở công thức cường độ trung bình $I$).',
              },
            ],
            hints: [
              'Chia $E_0$ cho $c = 299\\,792\\,458\\,\\mathrm{m/s}$.',
              'Nhân $10^6$ để đổi từ $\\mathrm{T}$ sang $\\mu\\mathrm{T}$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l4-4',
      moduleId: 'epn-m4',
      orderLabel: '4.4',
      title: 'Mật độ năng lượng, Vectơ Poynting & Áp suất bức xạ',
      subtitle: 'Ch. 12 · Cường độ I = ½ε₀cE₀² và phân biệt hấp thụ I/c với phản xạ 2I/c',
      slideRange: 'Slide Tuần 09 (Ch. 12) & Tuan9.pdf',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'epn-l4-4-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Bề mặt phản xạ hoàn toàn chịu áp suất gấp đôi bề mặt hấp thụ hoàn toàn',
          narrative:
            'Trong sóng phẳng chân không, năng lượng chia đều cho điện trường và từ trường: $\\langle u \\rangle = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}$. Cường độ sóng là công suất trung bình qua đơn vị diện tích vuông góc: $I = c\\langle u \\rangle = \\frac{1}{2}\\varepsilon_0 c E_0^2$.\n\nDo photon truyền động lượng $p = U/c$, áp suất bức xạ chiếu vuông góc lên màn:\n- **Hấp thụ hoàn toàn:** $p_r = \\frac{I}{c}$.\n- **Phản xạ hoàn toàn:** động lượng đổi chiều từ $+U/c$ thành $-U/c$ nên $\\Delta p$ gấp đôi $\\Rightarrow p_r = \\frac{2I}{c}$.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Quên kiểm tra bề mặt hấp thụ hay phản xạ',
              body: 'Luôn đọc kỹ đề cho mặt **đen (hấp thụ hoàn toàn)** hay mặt **gương (phản xạ hoàn toàn)** để tránh nhầm hệ số $1$ và $2$ trong $p_r$.',
              slideSource: 'Slide Tuần 09 (Ch. 12)',
            },
          ],
        },
        {
          id: 'epn-l4-4-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Tính cường độ trung bình và áp suất bức xạ',
          narrative:
            'Ta tính độc lập cường độ $I$ rồi chia cho $c$ để ra áp suất bức xạ theo đơn vị $\\mu\\mathrm{Pa}$.',
          workedExamples: [
            {
              id: 'epn-we-4-4',
              title: 'Ví dụ mẫu · Chùm sáng I = 1500 W/m² chiếu vuông góc lên hai loại bề mặt',
              problemStatement:
                'Một chùm sóng phẳng có cường độ trung bình $I = 1500\\,\\mathrm{W/m^2}$ chiếu vuông góc lên màn. Tính áp suất bức xạ khi màn: (a) hấp thụ hoàn toàn; (b) phản xạ hoàn toàn.',
              steps: [
                {
                  label: 'Bước 1 · Hấp thụ hoàn toàn',
                  markdownLatex:
                    '$p_{\\text{hấp thụ}} = \\frac{I}{c} = \\frac{1500}{299\\,792\\,458} \\approx 5.003\\times 10^{-6}\\,\\mathrm{Pa} \\approx 5.00\\,\\mu\\mathrm{Pa}$.',
                },
                {
                  label: 'Bước 2 · Phản xạ hoàn toàn',
                  markdownLatex:
                    '$p_{\\text{phản xạ}} = \\frac{2I}{c} \\approx 10.01\\,\\mu\\mathrm{Pa}$.',
                },
              ],
              conclusion:
                'Áp suất bức xạ lần lượt là $5.00\\,\\mu\\mathrm{Pa}$ (hấp thụ) và $10.01\\,\\mu\\mathrm{Pa}$ (phản xạ).',
            },
          ],
        },
        {
          id: 'epn-l4-4-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính áp suất bức xạ lên bề mặt hấp thụ hoàn toàn',
          narrative:
            'Thực hành phép tính độc lập cho áp suất bức xạ theo $\\mu\\mathrm{Pa}$ ở khung kiểm tra bên phải.',
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Chùm sóng EM cường độ $I = 1500\\,\\mathrm{W/m^2}$ chiếu vuông góc lên bề mặt **hấp thụ hoàn toàn**. Tính áp suất bức xạ theo $\\mu\\mathrm{Pa}$ (làm tròn 2 chữ số):',
            targetValue: 5,
            tolerance: 0.01,
            unitLabel: 'µPa',
            precision: 2,
            solutionLatex: 'p_r = \\frac{I}{c} = \\frac{1500}{299792458}\\times 10^6 \\approx 5.00\\,\\mu\\text{Pa}',
            solutionSummary:
              'Mặt hấp thụ hoàn toàn dùng công thức $p_r = I/c \\approx 5.003\\,\\mu\\mathrm{Pa} \\approx 5.00\\,\\mu\\mathrm{Pa}$.',
            commonMistakeHints: [
              {
                wrongValue: 10.01,
                tolerance: 0.05,
                coachMessage:
                  '$10.01\\,\\mu\\mathrm{Pa}$ ứng với mặt **phản xạ hoàn toàn** ($2I/c$); đề bài hỏi mặt **hấp thụ hoàn toàn** ($I/c$).',
              },
            ],
            hints: [
              'Với mặt hấp thụ hoàn toàn: $p_r = I / c$.',
              'Đổi $1\\,\\mathrm{Pa} = 10^6\\,\\mu\\mathrm{Pa}$.',
            ],
          },
        },
      ],
    },
  ],
};
