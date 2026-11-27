import { ModuleSpec } from '../../domain/types';
import { EPN_RC_CHARGE, EPN_RC_DISCHARGE, EPN_TWO_MESH, EPN_TWO_MESH_PRACTICE } from './presets';

export const EPN1096_MODULE_2: ModuleSpec = {
  id: 'epn-m2',
  order: 2,
  title: 'Chặng 2 · Mạch một chiều & Quá độ RC (Ch. 5–6)',
  sourceFile: 'Slide Tuần 03 (Ch. 5–6) · BaiTapTuan3.pdf',
  description:
    'Mật độ dòng và định luật Ohm vi phân, nguồn điện có nội trở, phương pháp dòng vòng Kirchhoff hai vòng có quy ước cực tính nguồn và quá độ nạp/xả tụ RC.',
  lessons: [
    {
      id: 'epn-l2-1',
      moduleId: 'epn-m2',
      orderLabel: '2.1',
      title: 'Dòng điện, Mật độ dòng & Điện trở suất',
      subtitle: 'Ch. 5 · Phân biệt tốc độ trôi, mật độ dòng J = I/S và bẫy đổi đơn vị mm² → m²',
      slideRange: 'Slide Tuần 03 (Ch. 5) & BaiTapTuan3.pdf',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'epn-l2-1-s1',
          phaseLabel: 'Khám phá',
          title: 'Dây dẫn dài gấp đôi và mảnh đi: điện trở đổi thế nào?',
          narrative:
            'Trong mạch một chiều (Ch. 5), điện trở của dây dẫn đồng nhất phụ thuộc hình học và vật liệu qua $R = \\rho \\frac{L}{S}$, trong đó mật độ dòng $J = \\frac{I}{S} = n e v_d$ liên hệ tốc độ trôi $v_d$ (chỉ vài phần chục $\\mathrm{mm/s}$) với cường độ $I$.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Bẫy đổi đơn vị tiết diện mm²',
              body: '$1\\,\\mathrm{mm^2} = (10^{-3}\\,\\mathrm{m})^2 = 10^{-6}\\,\\mathrm{m^2}$ (chứ không phải $10^{-3}\\,\\mathrm{m^2}$!). Sai hệ số $10^{-3}$ này làm điện trở lệch đi $1000$ lần.',
              slideSource: 'Slide Tuần 03 (Ch. 5)',
            },
          ],
        },
        {
          id: 'epn-l2-1-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Tính mật độ dòng J và điện trở dây đồng',
          narrative:
            'Đưa mọi kích thước về mét chuẩn ($\\mathrm{mm^2} \\to 10^{-6}\\,\\mathrm{m^2}$) trước khi thế vào công thức $\\rho L / S$.',
          workedExamples: [
            {
              id: 'epn-we-2-1',
              title: 'Ví dụ mẫu · Dây đồng L = 10 m, tiết diện S = 1.0 mm² mang dòng 2.0 A',
              problemStatement:
                'Dây đồng có điện trở suất $\\rho = 1.7\\times 10^{-8}\\,\\Omega\\cdot\\mathrm{m}$, dài $L = 10\\,\\mathrm{m}$, tiết diện $S = 1.0\\,\\mathrm{mm^2}$ mang dòng $I = 2.0\\,\\mathrm{A}$. Tính mật độ dòng $J$ và điện trở $R$.',
              steps: [
                {
                  label: 'Bước 1 · Đổi tiết diện sang m²',
                  markdownLatex: '$S = 1.0\\,\\mathrm{mm^2} = 1.0 \\times 10^{-6}\\,\\mathrm{m^2}$.',
                },
                {
                  label: 'Bước 2 · Tính J và R',
                  markdownLatex:
                    '$J = \\frac{2.0}{10^{-6}} = 2.0\\times 10^6\\,\\mathrm{A/m^2}$; $R = 1.7\\times 10^{-8} \\times \\frac{10}{10^{-6}} = 0.17\\,\\Omega$.',
                },
              ],
              conclusion: '$J = 2.0\\times 10^6\\,\\mathrm{A/m^2}$ và $R = 0.17\\,\\Omega$.',
            },
          ],
        },
        {
          id: 'epn-l2-1-s3',
          phaseLabel: 'Thực hành',
          title: 'Tự tính điện trở dây dẫn khi chiều dài và tiết diện cùng tăng',
          narrative:
            'Thực hành kiểm tra nhanh chuyển đổi đơn vị $\\mathrm{mm^2} \\to \\mathrm{m^2}$ ngay ở bài toán bên phải.',
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Một dây đồng ($\\rho = 1.7\\times 10^{-8}\\,\\Omega\\cdot\\mathrm{m}$) dài $L = 20\\,\\mathrm{m}$ có tiết diện $S = 2.0\\,\\mathrm{mm^2}$. Tính điện trở $R$ theo $\\Omega$:',
            targetValue: 0.17,
            tolerance: 0.002,
            unitLabel: 'Ω',
            precision: 2,
            solutionLatex:
              'R = 1.7\\times 10^{-8} \\cdot \\frac{20}{2.0\\times 10^{-6}} = 0.17\\,\\Omega',
            solutionSummary:
              'Cả $L$ và $S$ cùng tăng gấp đôi nên tỉ số $L/S$ không đổi, kết quả vẫn là $0.17\\,\\Omega$.',
            commonMistakeHints: [
              {
                wrongValue: 0.00017,
                tolerance: 0.00005,
                coachMessage:
                  'Bạn đang đổi $1\\,\\mathrm{mm^2} = 10^{-3}\\,\\mathrm{m^2}$. Nhớ $1\\,\\mathrm{mm^2} = 10^{-6}\\,\\mathrm{m^2}$!',
              },
            ],
            hints: [
              'Đổi $S = 2.0\\,\\mathrm{mm^2} = 2.0\\times 10^{-6}\\,\\mathrm{m^2}$.',
              'Thay vào $R = \\rho L / S$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l2-2',
      moduleId: 'epn-m2',
      orderLabel: '2.2',
      title: 'Nguồn có nội trở & Công suất truyền tải',
      subtitle: 'Ch. 5 · Hiệu điện thế cực nguồn U = E - Ir và điều kiện công suất cực đại',
      slideRange: 'Slide Tuần 03 (Ch. 5) & BaiTapTuan3.pdf',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'epn-l2-2-s1',
          phaseLabel: 'Vấn đề',
          title: 'Tại sao nguồn 12 V đo khi có tải lại tụt xuống còn 10 V?',
          narrative:
            'Nguồn thực tế có suất điện động $\\mathcal{E}$ và nội trở $r > 0$. Khi dòng $I = \\frac{\\mathcal{E}}{R + r}$ chạy qua, một phần điện áp $I r$ sụt ngay bên trong nguồn, khiến hiệu điện thế hai đầu cực chỉ còn $U = \\mathcal{E} - I r = I R$.',
          callouts: [
            {
              kind: 'definition',
              title: 'Định lý phối hợp trở kháng công suất cực đại',
              body: 'Công suất tỏa trên tải $P = \\left(\\frac{\\mathcal{E}}{R + r}\\right)^2 R$ đạt cực đại $P_{\\max} = \\frac{\\mathcal{E}^2}{4r}$ khi $R = r$ (khi đó hiệu suất nguồn đạt $50\\%$).',
              slideSource: 'Slide Tuần 03 (Ch. 5)',
            },
          ],
        },
        {
          id: 'epn-l2-2-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Mạch một vòng có nội trở nguồn',
          narrative:
            'Luôn cộng cả $R + r$ ở mẫu số khi tìm $I$, sau đó tính riêng $U_{\\text{cực}}$ và công suất mạch ngoài $P_{\\text{ngoài}} = I^2 R$.',
          workedExamples: [
            {
              id: 'epn-we-2-2',
              title: 'Ví dụ mẫu · Nguồn E = 12 V, r = 1 Ω cấp cho tải R = 5 Ω',
              problemStatement:
                'Mắc điện trở $R = 5\\,\\Omega$ vào nguồn $\\mathcal{E} = 12\\,\\mathrm{V}$, nội trở $r = 1\\,\\Omega$. Tính dòng điện $I$, hiệu điện thế $U$ hai đầu nguồn và công suất tiêu thụ trên $R$.',
              steps: [
                {
                  label: 'Bước 1 · Dòng điện toàn mạch',
                  markdownLatex: '$I = \\frac{\\mathcal{E}}{R + r} = \\frac{12}{5 + 1} = 2.0\\,\\mathrm{A}$.',
                },
                {
                  label: 'Bước 2 · Điện áp cực và công suất tải',
                  markdownLatex:
                    '$U = \\mathcal{E} - I r = 12 - 2(1) = 10\\,\\mathrm{V}$; $P_R = I^2 R = 2^2 \\times 5 = 20\\,\\mathrm{W}$.',
                },
              ],
              conclusion: '$I = 2.0\\,\\mathrm{A}$, $U = 10\\,\\mathrm{V}$ và $P_R = 20\\,\\mathrm{W}$.',
            },
          ],
        },
        {
          id: 'epn-l2-2-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính công suất trên tải R khi kể đến nội trở r',
          narrative:
            'Giải bài toán mạch kín một vòng có nội trở $r$ ở khung bên phải.',
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Nguồn có $\\mathcal{E} = 9\\,\\mathrm{V}, r = 0.5\\,\\Omega$ nối với tải $R = 2.5\\,\\Omega$. Tính công suất tiêu thụ trên tải $R$ (đơn vị $\\mathrm{W}$):',
            targetValue: 22.5,
            tolerance: 0.05,
            unitLabel: 'W',
            precision: 1,
            solutionLatex:
              'I = \\frac{9}{2.5 + 0.5} = 3\\,\\text{A} \\implies P_R = I^2 R = 3^2 \\times 2.5 = 22.5\\,\\text{W}',
            solutionSummary:
              'Dòng toàn mạch $I = 3\\,\\mathrm{A}$ cho công suất trên $R$ là $22.5\\,\\mathrm{W}$ (nội trở tiêu hao thêm $4.5\\,\\mathrm{W}$).',
            commonMistakeHints: [
              {
                wrongValue: 32.4,
                tolerance: 0.2,
                coachMessage:
                  'Bạn đang dùng công thức $\\mathcal{E}^2/R = 81/2.5 = 32.4$ mà quên mất độ sụt áp trên nội trở $r = 0.5\\,\\Omega$!',
              },
            ],
            hints: [
              'Tính $I = \\mathcal{E}/(R + r)$ trước.',
              'Sau đó tính $P_R = I^2 R$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l2-3',
      moduleId: 'epn-m2',
      orderLabel: '2.3',
      title: 'Kirchhoff hai vòng & Quy ước dòng nhánh chung',
      subtitle: 'Ch. 6 · Thiết lập ma trận KVL theo chiều kim đồng hồ và cực nguồn có dấu',
      slideRange: 'Slide Tuần 03 (Ch. 6) & BaiTapTuan3.pdf',
      estimatedMinutes: 15,
      steps: [
        {
          id: 'epn-l2-3-s1',
          phaseLabel: 'Vấn đề',
          title: 'Nhầm dấu nhánh chung khiến hệ Kirchhoff mất nghiệm đúng',
          narrative:
            'Khi giải mạch hai vòng có điện trở chung $R_S$, hai dòng vòng tham chiếu $I_1, I_2$ cùng quay **thuận chiều kim đồng hồ** sẽ đi qua nhánh chung $R_S$ **ngược chiều nhau** ($I_{\\text{chung}} = I_1 - I_2$ tính theo chiều vòng 1).\n\nQuy ước nguồn trong Lab: giá trị dương của $E_{\\text{trái}}$ hoặc $E_{\\text{phải}}$ biểu thị độ tăng thế dọc theo vòng kim đồng hồ tương ứng (nhánh trái cực `+` ở trên, nhánh phải cực `+` ở dưới; nếu nguồn phải đặt cực `+` ở trên thì nhập số âm).',
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Kirchhoff 2 vòng mẫu chuẩn',
            caption: 'Quan sát hai vòng 4/4/2 Ω với E_trái = +10 V, E_phải = +2 V.',
            physicsPreset: EPN_TWO_MESH,
          },
        },
        {
          id: 'epn-l2-3-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Hệ hai vòng 4/4/2 Ω và 10/2 V',
          narrative:
            'Hệ phương trình vòng đối xứng dạng tổng quát là $\\begin{pmatrix} R_L + R_S & -R_S \\\\ -R_S & R_R + R_S \\end{pmatrix}\\begin{pmatrix} I_1 \\\\ I_2 \\end{pmatrix} = \\begin{pmatrix} E_L \\\\ E_R \\end{pmatrix}$. Sau khi giải, luôn thay ngược lại hai phương trình để kiểm tra số dư bằng $0$.',
          workedExamples: [
            {
              id: 'epn-we-2-3',
              title: 'Ví dụ mẫu · Giải hệ [[6, -2], [-2, 6]] [I₁, I₂]^T = [10, 2]^T',
              problemStatement:
                'Cho $R_L = 4\\,\\Omega, R_R = 4\\,\\Omega, R_S = 2\\,\\Omega$, $E_L = 10\\,\\mathrm{V}$ và $E_R = 2\\,\\mathrm{V}$ theo quy ước độ tăng thế thuận chiều kim đồng hồ. Tìm $I_1, I_2$ và dòng nhánh chung.',
              steps: [
                {
                  label: 'Bước 1 · Viết hai phương trình KVL',
                  markdownLatex:
                    '$6 I_1 - 2 I_2 = 10$ và $-2 I_1 + 6 I_2 = 2$.',
                },
                {
                  label: 'Bước 2 · Giải định thức và dòng nhánh chung',
                  markdownLatex:
                    '$\\Delta = 36 - 4 = 32 \\Rightarrow I_1 = 2\\,\\mathrm{A},\\ I_2 = 1\\,\\mathrm{A},\\ I_{\\text{chung}} = I_1 - I_2 = 1\\,\\mathrm{A}$.',
                },
              ],
              conclusion:
                '$I_1 = 2\\,\\mathrm{A},\\ I_2 = 1\\,\\mathrm{A}$, dòng nhánh chung xuôi chiều vòng 1 là $1\\,\\mathrm{A}$.',
            },
          ],
          predictionPrompt: {
            question:
              'Nếu giữ nguyên $R_L = R_R = 4\\,\\Omega, R_S = 2\\,\\Omega, E_L = 10\\,\\mathrm{V}$ nhưng đảo nguồn phải thành $E_R = -4\\,\\mathrm{V}$ (cực `+` ở trên), dấu của $I_2$ sẽ thế nào?',
            options: [
              'I₂ mang dấu âm (chảy ngược chiều kim đồng hồ trong vòng 2)',
              'I₂ vẫn dương vì R dương',
            ],
            revealNote:
              'Chính xác! Kết quả giải hệ là I₁ = 1.625 A, I₂ = -0.125 A và nhánh chung tăng lên 1.75 A.',
          },
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Thử đảo nguồn phải (-4 V)',
            physicsPreset: EPN_TWO_MESH_PRACTICE,
            revealAfterPrediction: true,
          },
        },
        {
          id: 'epn-l2-3-s3',
          phaseLabel: 'Thực hành',
          title: 'Thực hành có dấu · Nguồn phải lật cực (-4 V)',
          narrative:
            'Sử dụng preset đã lật nguồn phải $E_{\\text{phải}} = -4\\,\\mathrm{V}$ trong Lab bên phải và nhập đúng giá trị đại số của $I_2$.',
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Kirchhoff 2 vòng đảo cực phải',
            physicsPreset: EPN_TWO_MESH_PRACTICE,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Với $R_L=4\\,\\Omega, R_R=4\\,\\Omega, R_S=2\\,\\Omega, E_L=10\\,\\mathrm{V}, E_R=-4\\,\\mathrm{V}$, tính dòng vòng $I_2$ có dấu (đơn vị $\\mathrm{A}$, lấy 3 chữ số thập phân):',
            targetValue: -0.125,
            tolerance: 0.002,
            unitLabel: 'A',
            precision: 3,
            solutionLatex:
              'I_2 = \\frac{6(-4) - (-2)(10)}{32} = \\frac{-4}{32} = -0.125\\,\\text{A}',
            solutionSummary:
              'Từ $-2 I_1 + 6 I_2 = -4$ và $6 I_1 - 2 I_2 = 10$, quy tắc Cramer cho $I_2 = -4/32 = -0.125\\,\\mathrm{A}$ (chạy ngược chiều kim đồng hồ).',
            commonMistakeHints: [
              {
                wrongValue: 0.125,
                tolerance: 0.005,
                coachMessage:
                  'Độ lớn $0.125\\,\\mathrm{A}$ đúng rồi, nhưng chiều thực tế ngược chiều kim đồng hồ tham chiếu nên phải mang **dấu trừ** ($-0.125\\,\\mathrm{A}$)!',
              },
            ],
            hints: [
              'Kiểm tra lại cột 2 trong định thức Cramer: $\\det \\begin{pmatrix} 6 & 10 \\\\ -2 & -4 \\end{pmatrix} = -24 + 20 = -4$.',
              'Chia cho định thức mẫu $\\Delta = 32$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l2-4',
      moduleId: 'epn-m2',
      orderLabel: '2.4',
      title: 'Quá độ nạp/xả mạch RC & Hằng số thời gian τ',
      subtitle: 'Ch. 6 · Một công thức điều kiện đầu v_C(t) = V_s + (V_0 - V_s)e^{-t/τ}',
      slideRange: 'Slide Tuần 03 (Ch. 6) & BaiTapTuan3.pdf',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'epn-l2-4-s1',
          phaseLabel: 'Khám phá',
          title: 'Nạp tụ và xả tụ thực chất chỉ là hai điều kiện đầu của cùng một phương trình',
          narrative:
            'Phương trình vi phân $RC \\frac{dv_C}{dt} + v_C = V_s$ có nghiệm tổng quát duy nhất $v_C(t) = V_s + (V_0 - V_s)e^{-t/\\tau}$ với $\\tau = RC$.\n- **Nạp tụ từ 0:** $V_0 = 0, V_s > 0 \\Rightarrow v_C(t) = V_s(1 - e^{-t/\\tau})$.\n- **Xả tụ qua điện trở:** $V_s = 0, V_0 > 0 \\Rightarrow v_C(t) = V_0 e^{-t/\\tau}$.',
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Đường xả tụ RC từ 10 V về 0 V',
            caption: 'So sánh đường cong xả tụ với trường hợp nạp tụ.',
            physicsPreset: EPN_RC_DISCHARGE,
          },
        },
        {
          id: 'epn-l2-4-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Nạp tụ 1 mF qua 1 kΩ tại thời điểm t = τ = 1 s',
          narrative:
            'Quy đổi đơn vị trước khi tính $\\tau$: $1\\,\\mathrm{k\\Omega} = 1000\\,\\Omega$, $1\\,\\mathrm{mF} = 10^{-3}\\,\\mathrm{F}$ nên tích $\\tau = RC = 1\\,\\mathrm{s}$ (kilo và milli triệt tiêu nhau).',
          workedExamples: [
            {
              id: 'epn-we-2-4',
              title: 'Ví dụ mẫu · Tính τ và v_C(1 s) khi nạp tụ từ V_0 = 0',
              problemStatement:
                'Mắc tụ $C = 1\\,\\mathrm{mF}$ chưa tích điện ($V_C(0) = 0$) nối tiếp với $R = 1\\,\\mathrm{k\\Omega}$ vào nguồn một chiều $V_s = 10\\,\\mathrm{V}$. Tính $\\tau$ và điện áp trên tụ tại $t = 1\\,\\mathrm{s}$.',
              steps: [
                {
                  label: 'Bước 1 · Tính hằng số thời gian τ',
                  markdownLatex: '$\\tau = R C = (1000\\,\\Omega)(10^{-3}\\,\\mathrm{F}) = 1\\,\\mathrm{s}$.',
                },
                {
                  label: 'Bước 2 · Điện áp tại t = τ',
                  markdownLatex:
                    '$v_C(1) = 10(1 - e^{-1/1}) = 10(1 - 0.367879441) \\approx 6.321205588\\,\\mathrm{V}$.',
                },
              ],
              conclusion:
                'Sau đúng $1\\tau$, tụ nạp được $\\approx 63.2\\%$ điện áp nguồn ($6.32\\,\\mathrm{V}$).',
            },
          ],
        },
        {
          id: 'epn-l2-4-s3',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra điện áp nạp tụ tại t = 1 s',
          narrative:
            'Dùng Bàn thực hành đã nạp điều kiện đầu $V_0 = 0, V_s = 10\\,\\mathrm{V}$ để kiểm chứng điện áp tại $t = 1\\,\\mathrm{s}$.',
          workbench: {
            kind: 'physics-circuits',
            title: 'Lab Mạch · Quá độ nạp tụ RC',
            physicsPreset: EPN_RC_CHARGE,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Với $V_s = 10\\,\\mathrm{V}, V_C(0) = 0, R = 1\\,\\mathrm{k\\Omega}, C = 1\\,\\mathrm{mF}$, nhập điện áp tụ $v_C(1\\,\\mathrm{s})$ theo đơn vị $\\mathrm{V}$ (làm tròn $2$ chữ số thập phân):',
            targetValue: 6.32,
            tolerance: 0.00495,
            unitLabel: 'V',
            precision: 2,
            solutionLatex: 'v_C(1) = 10\\left(1 - e^{-1}\\right) = 6.3212\\,\\text{V} \\approx 6.32\\,\\text{V}',
            solutionSummary:
              'Hằng số thời gian $\\tau = 1\\,\\mathrm{s}$ nên $v_C(1) = 10(1 - e^{-1}) \\approx 6.32\\,\\mathrm{V}$.',
            commonMistakeHints: [
              {
                wrongValue: 3.68,
                tolerance: 0.02,
                coachMessage:
                  '$3.68\\,\\mathrm{V} = 10 e^{-1}$ là điện áp khi **xả tụ** từ $10\\,\\mathrm{V}$ về $0\\,\\mathrm{V}$, còn đây là quá trình **nạp tụ** từ $0$ lên $10\\,\\mathrm{V}$.',
              },
            ],
            hints: [
              'Kiểm tra $\\tau = R C = 1\\,\\mathrm{s}$.',
              'Dùng $v_C(t) = V_s(1 - e^{-t/\\tau})$.',
            ],
          },
        },
      ],
    },
  ],
};
