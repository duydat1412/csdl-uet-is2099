import { ExamPaperSpec } from '../../platform/types';

export const EPN1096_EXAMS: ExamPaperSpec[] = [
  {
    id: 'EPN1096-DE01',
    code: 'EPN1096-DE01',
    title: 'Đề luyện Tự luận 01 · Điện tĩnh, Mạch điện & Điện từ trường (Ch. 1–10)',
    durationMinutes: 90,
    semesterLabel: 'Đề luyện biên soạn theo học liệu · 100% Tự luận',
    description:
      'Đề luyện biên soạn theo học liệu UET Vật lí đại cương 2 (Ch. 1–10): Chồng chất điện trường/thế, Gauss cầu, Tụ điện môi, Kirchhoff hai vòng có dấu, Quá độ RC/RL, Lực Lorentz, Dây thẳng dài và Faraday–Lenz.',
    mcqQuestions: [],
    writtenProblems: [
      {
        id: 'EPN1096-DE01-q1',
        title: 'Câu 1 · Chồng chất trường–thế Coulomb & Định luật Gauss mặt cầu (1.50 điểm)',
        topicTag: 'Ch. 1–2 · Coulomb & Gauss',
        totalPoints: 1.5,
        contextMarkdownLatex:
          'Dùng hằng số Coulomb $k = 8.9875517923\\times 10^9\\,\\mathrm{N\\cdot m^2/C^2}$ ($\\varepsilon_0 = \\frac{1}{4\\pi k}$). Đặt hai điện tích điểm $q_1 = +1\\,\\mathrm{nC}$ tại $(-1, 0)\\,\\mathrm{m}$ và $q_2 = +1\\,\\mathrm{nC}$ tại $(+1, 0)\\,\\mathrm{m}$.',
        subparts: [
          {
            id: 'EPN1096-DE01-q1-a',
            label: 'Ý a · Phân biệt đại lượng vectơ và vô hướng tại O(0, 0)',
            points: 0.25,
            prompt:
              'Giải thích vì sao tại gốc tọa độ $O(0, 0)$, cường độ điện trường tổng hợp $\\vec{E}$ triệt tiêu nhưng điện thế tổng $V$ (mốc vô cực) lại khác $0$.',
            solutionMarkdownLatex: [
              'Điện trường là đại lượng **vectơ**: $\\vec{E}_1$ hướng theo $+x$, $\\vec{E}_2$ hướng theo $-x$ với độ lớn bằng nhau nên $\\vec{E}_1 + \\vec{E}_2 = \\vec{0}$.',
              'Điện thế là đại lượng **vô hướng**: $V = V_1 + V_2 = \\frac{kq_1}{r_1} + \\frac{kq_2}{r_2}$; hai điện tích cùng dương nên $V > 0$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.25đ khi giải thích đủ cả hai ý: cường độ trường E là vectơ ngược chiều nên triệt tiêu và điện thế V là vô hướng dương nên cộng đại số.',
          },
          {
            id: 'EPN1096-DE01-q1-b',
            label: 'Ý b · Tính điện thế V tại gốc tọa độ O(0, 0)',
            points: 0.5,
            prompt: 'Tính chính xác giá trị $V$ tại $O(0, 0)$ (làm tròn $2$ chữ số thập phân).',
            solutionMarkdownLatex: [
              'Đổi $q_1 = q_2 = 10^{-9}\\,\\mathrm{C}$, khoảng cách $r_1 = r_2 = 1\\,\\mathrm{m}$:',
              '$$V = 2 \\times \\frac{8.9875517923\\times 10^9 \\times 10^{-9}}{1} = 17.9751035846\\,\\mathrm{V} \\approx 17.98\\,\\mathrm{V}$$',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi đổi đúng 1 nC = 10⁻⁹ C, lập tổng V₁ + V₂ và tính đúng 17.98 V.',
          },
          {
            id: 'EPN1096-DE01-q1-c',
            label: 'Ý c · Tính điện thông Φ_E và cường độ E(r) trên mặt cầu Gauss',
            points: 0.5,
            prompt:
              'Xét mặt cầu Gauss bán kính $r = 0.5\\,\\mathrm{m}$ bao kín điện tích điểm $Q = +2\\,\\mathrm{nC}$ đặt tại tâm. Tính điện thông $\\Phi_E$ và cường độ trường $E(r)$.',
            solutionMarkdownLatex: [
              'Điện thông qua mặt kín: $\\Phi_E = \\frac{Q}{\\varepsilon_0} = 4\\pi k Q = 4\\pi(8.9875517923\\times 10^9)(2\\times 10^{-9}) \\approx 225.88\\,\\mathrm{N\\cdot m^2/C}$.',
              'Nhờ đối xứng cầu: $E(r) = \\frac{k Q}{r^2} = \\frac{8.98755\\times 10^9 \\times 2\\times 10^{-9}}{0.5^2} \\approx 71.90\\,\\mathrm{V/m}$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi tính đúng cả Φ_E ≈ 225.88 N·m²/C và E(r) ≈ 71.90 V/m.',
          },
          {
            id: 'EPN1096-DE01-q1-d',
            label: 'Ý d · Hệ quả khi điện tích dịch lệch khỏi tâm mặt cầu',
            points: 0.25,
            prompt:
              'Nếu điện tích $Q$ bị dịch lệch khỏi tâm (mất đối xứng cầu), đại lượng nào giữ nguyên và đại lượng nào không thể suy trực tiếp từ định luật Gauss?',
            solutionMarkdownLatex: [
              'Khi mất đối xứng cầu: $\\Phi_E = Q/\\varepsilon_0$ vẫn giữ nguyên, nhưng không rút được $E(r)$ đều tại từng điểm trên mặt cầu.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.25đ khi chỉ rõ Φ_E giữ nguyên còn E(r) không rút trực tiếp được vì mất đối xứng cầu.',
          },
        ],
      },
      {
        id: 'EPN1096-DE01-q2',
        title: 'Câu 2 · Công lực điện, Thế năng & Tụ điện có điện môi (1.75 điểm)',
        topicTag: 'Ch. 3–4 · Điện thế & Tụ điện',
        totalPoints: 1.75,
        contextMarkdownLatex:
          'Xét điện trường tĩnh và tụ điện phẳng không khí lý tưởng $C_0 = 2\\,\\mu\\mathrm{F}$ ban đầu được tích điện đến hiệu điện thế $V_0 = 10\\,\\mathrm{V}$.',
        subparts: [
          {
            id: 'EPN1096-DE01-q2-a',
            label: 'Ý a · Công của lực điện trường A_AB',
            points: 0.5,
            prompt:
              'Tính công của lực điện trường $A_{AB}$ (kèm dấu) khi dịch chuyển điện tích $q = -2\\,\\mu\\mathrm{C}$ từ điểm $A$ có $V_A = 50\\,\\mathrm{V}$ đến điểm $B$ có $V_B = 20\\,\\mathrm{V}$.',
            solutionMarkdownLatex: [
              '$$A_{AB} = q(V_A - V_B) = (-2\\times 10^{-6})(50 - 20) = -60\\,\\mu\\mathrm{J}$$',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi viết đúng công thức q(V_A − V_B) và tính đúng A_AB = −60 µJ.',
          },
          {
            id: 'EPN1096-DE01-q2-b',
            label: 'Ý b · Độ biến thiên thế năng ΔW_t',
            points: 0.25,
            prompt: 'Suy ra độ biến thiên thế năng điện trường $\\Delta W_t$ trong quá trình dịch chuyển trên.',
            solutionMarkdownLatex: [
              '$$\\Delta W_t = -A_{AB} = +60\\,\\mu\\mathrm{J}$$',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.25đ khi liên hệ đúng ΔW_t = −A_AB = +60 µJ.',
          },
          {
            id: 'EPN1096-DE01-q2-c',
            label: 'Ý c · Chèn điện môi κ = 3 khi ngắt nguồn (giữ Q)',
            points: 0.5,
            prompt:
              'Lấp kín tụ $C_0 = 2\\,\\mu\\mathrm{F}$ ($V_0 = 10\\,\\mathrm{V}$) bằng chất điện môi $\\kappa = 3$ sau khi đã ngắt nguồn. Tính $C, Q, V, W$.',
            solutionMarkdownLatex: [
              '$Q_0 = C_0 V_0 = 20\\,\\mu\\mathrm{C}$; điện dung mới $C = \\kappa C_0 = 6\\,\\mu\\mathrm{F}$.',
              'Vì ngắt nguồn nên giữ $Q = 20\\,\\mu\\mathrm{C}$, $V = V_0/\\kappa = 10/3\\,\\mathrm{V} \\approx 3.333\\,\\mathrm{V}$, $W = \\frac{Q^2}{2C} = \\frac{1}{3}\\times 10^{-4}\\,\\mathrm{J} \\approx 33.33\\,\\mu\\mathrm{J}$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi tìm đúng C = 6 µF và đủ Q = 20 µC, V ≈ 3.333 V, W ≈ 33.33 µJ.',
          },
          {
            id: 'EPN1096-DE01-q2-d',
            label: 'Ý d · Chèn điện môi κ = 3 khi nối nguồn (giữ V)',
            points: 0.5,
            prompt:
              'Lặp lại câu trên khi giữ nguyên nguồn $V_0 = 10\\,\\mathrm{V}$ trong suốt quá trình chèn điện môi $\\kappa = 3$. Tính $C, Q, V, W$.',
            solutionMarkdownLatex: [
              'Giữ nguyên nguồn nên $C = 6\\,\\mu\\mathrm{F}$, $V = 10\\,\\mathrm{V}$, $Q = C V = 60\\,\\mu\\mathrm{C}$, $W = \\frac{1}{2}CV^2 = 3\\times 10^{-4}\\,\\mathrm{J} = 300\\,\\mu\\mathrm{J}$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi giữ V = 10 V và tính đúng C = 6 µF, Q = 60 µC, W = 300 µJ.',
          },
        ],
      },
      {
        id: 'EPN1096-DE01-q3',
        title: 'Câu 3 · Mạch điện hai vòng Kirchhoff & Đảo cực nguồn (1.75 điểm)',
        topicTag: 'Ch. 6 · Kirchhoff hai vòng',
        totalPoints: 1.75,
        contextMarkdownLatex:
          'Xét mạch hai vòng thụ động gồm điện trở nhánh ngoài trái $R_L = 4\\,\\Omega$, nhánh ngoài phải $R_R = 4\\,\\Omega$ và nhánh chung ở giữa $R_S = 2\\,\\Omega$. Hai dòng vòng $I_1$ (vòng trái) và $I_2$ (vòng phải) chọn thuận chiều kim đồng hồ; dòng nhánh chung chọn từ trên xuống dưới (thuận $I_1$).',
        subparts: [
          {
            id: 'EPN1096-DE01-q3-a',
            label: 'Ý a · Thiết lập ma trận KVL hai vòng (E_L = 10 V, E_R = 2 V)',
            points: 0.25,
            prompt:
              'Nguồn trái có cực $+$ ở trên ($E_L = 10\\,\\mathrm{V}$) và nguồn phải có cực $+$ ở dưới ($E_R = 2\\,\\mathrm{V}$). Thiết lập hệ phương trình / ma trận KVL hai vòng theo chiều kim đồng hồ.',
            solutionMarkdownLatex: [
              'Ma trận KVL hai vòng: $\\begin{pmatrix} 6 & -2 \\\\ -2 & 6 \\end{pmatrix}\\begin{pmatrix} I_1 \\\\ I_2 \\end{pmatrix} = \\begin{pmatrix} 10 \\\\ 2 \\end{pmatrix}$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.25đ khi viết đúng ma trận KVL (6, -2; -2, 6) với vế phải (10; 2).',
          },
          {
            id: 'EPN1096-DE01-q3-b',
            label: 'Ý b · Giải I₁, I₂ và dòng nhánh chung',
            points: 0.5,
            prompt: 'Giải hệ KVL vừa lập để tính $I_1, I_2$ và dòng nhánh chung $I_{\\text{chung}}$.',
            solutionMarkdownLatex: [
              'Giải hệ cho $I_1 = 2\\,\\mathrm{A}$, $I_2 = 1\\,\\mathrm{A}$ và dòng nhánh chung $I_{\\text{chung}} = I_1 - I_2 = 1\\,\\mathrm{A}$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi giải đúng I₁ = 2 A, I₂ = 1 A và I_chung = 1 A.',
          },
          {
            id: 'EPN1096-DE01-q3-c',
            label: 'Ý c · Đảo cực nguồn phải (E_R = -4 V) và tìm I₁, I₂',
            points: 0.5,
            prompt:
              'Lật cực nguồn phải lên trên với độ lớn $4\\,\\mathrm{V}$ (tức $E_R = -4\\,\\mathrm{V}$ theo vòng 2 kim đồng hồ). Thiết lập hệ mới và tính $I_1, I_2$.',
            solutionMarkdownLatex: [
              'Hệ mới: $6 I_1 - 2 I_2 = 10$ và $-2 I_1 + 6 I_2 = -4$.',
              'Định thức $\\Delta = 32 \\Rightarrow I_1 = \\frac{60 - 8}{32} = 1.625\\,\\mathrm{A}$, $I_2 = \\frac{-24 + 20}{32} = -0.125\\,\\mathrm{A}$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi lập đúng vế phải -4 V và giải đúng I₁ = 1.625 A, I₂ = -0.125 A.',
          },
          {
            id: 'EPN1096-DE01-q3-d',
            label: 'Ý d · Dòng nhánh chung mới và kiểm tra số dư KVL',
            points: 0.5,
            prompt:
              'Tính dòng nhánh chung mới $I_{\\text{chung}}$ khi $E_R = -4\\,\\mathrm{V}$ và thay nghiệm vào cả hai phương trình để kiểm tra số dư.',
            solutionMarkdownLatex: [
              '$I_{\\text{chung}} = 1.625 - (-0.125) = 1.75\\,\\mathrm{A}$.',
              'Kiểm tra số dư: $6(1.625) - 2(-0.125) - 10 = 0$; $-2(1.625) + 6(-0.125) - (-4) = 0$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi tính đúng I_chung = 1.75 A và thay kiểm tra số dư bằng 0 ở cả hai phương trình.',
          },
        ],
      },
      {
        id: 'EPN1096-DE01-q4',
        title: 'Câu 4 · Mạch quá độ nạp và xả tụ RC (1.50 điểm)',
        topicTag: 'Ch. 6 · Quá độ RC',
        totalPoints: 1.5,
        contextMarkdownLatex:
          'Cho tụ điện $C = 1\\,\\mathrm{mF}$ mắc nối tiếp điện trở $R = 1\\,\\mathrm{k\\Omega}$ và nguồn một chiều $V_s = 10\\,\\mathrm{V}$.',
        subparts: [
          {
            id: 'EPN1096-DE01-q4-a',
            label: 'Ý a · Hằng số thời gian τ và điện áp tụ v_C(1)',
            points: 0.5,
            prompt:
              'Ban đầu tụ chưa tích điện ($V_C(0) = 0$). Đóng khóa nạp tụ ở $t = 0$. Tính hằng số thời gian $\\tau$ và điện áp trên tụ $v_C$ tại $t = 1\\,\\mathrm{s}$.',
            solutionMarkdownLatex: [
              '$\\tau = R C = 1000\\,\\Omega \\times 10^{-3}\\,\\mathrm{F} = 1\\,\\mathrm{s}$.',
              '$$v_C(1) = 10(1 - e^{-1/1}) \\approx 6.321205588\\,\\mathrm{V} \\approx 6.32\\,\\mathrm{V}$$',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi tính đúng τ = 1 s và v_C(1) ≈ 6.32 V.',
          },
          {
            id: 'EPN1096-DE01-q4-b',
            label: 'Ý b · Dòng điện nạp tụ tại t = 1 s',
            points: 0.25,
            prompt: 'Tính cường độ dòng điện $i(1)$ trong mạch nạp ở $t = 1\\,\\mathrm{s}$.',
            solutionMarkdownLatex: [
              '$$i(1) = \\frac{10 - 6.3212}{1000} \\approx 3.68\\,\\mathrm{mA}$$',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi tính đúng i(1) ≈ 3.68 mA.',
          },
          {
            id: 'EPN1096-DE01-q4-c',
            label: 'Ý c · Phương trình xả tụ v_C(t)',
            points: 0.25,
            prompt:
              'Khi tụ đã nạp đầy $10\\,\\mathrm{V}$, gạt khóa nối tắt bỏ nguồn để tụ xả qua điện trở $R = 1\\,\\mathrm{k\\Omega}$. Viết biểu thức $v_C(t)$.',
            solutionMarkdownLatex: [
              'Đặt $V_s = 0, V_0 = 10\\,\\mathrm{V} \\Rightarrow v_C(t) = 10 e^{-t/\\tau} = 10 e^{-t}\\,\\mathrm{V}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi viết đúng hàm xả v_C(t) = 10e^(-t/τ) = 10e^(-t) V.',
          },
          {
            id: 'EPN1096-DE01-q4-d',
            label: 'Ý d · Thời gian điện áp xả giảm còn một nửa',
            points: 0.5,
            prompt: 'Tìm thời gian $t$ để điện áp tụ giảm từ $10\\,\\mathrm{V}$ xuống còn $5\\,\\mathrm{V}$.',
            solutionMarkdownLatex: [
              'Khi $v_C(t) = 5\\,\\mathrm{V} \\Rightarrow e^{-t} = 0.5 \\Rightarrow t = \\tau\\ln 2 \\approx 0.693\\,\\mathrm{s}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi giải đúng t = ln 2 ≈ 0.693 s.',
          },
        ],
      },
      {
        id: 'EPN1096-DE01-q5',
        title: 'Câu 5 · Lực Lorentz & Từ trường dòng thẳng dài (1.75 điểm)',
        topicTag: 'Ch. 7–8 · Lorentz & Ampère',
        totalPoints: 1.75,
        contextMarkdownLatex:
          'Xét hệ trục vuông góc thuận $Oxyz$. Hạt khối lượng $m = 1\\,\\mathrm{g}$ mang điện tích $q = -2\\,\\mu\\mathrm{C}$ chuyển động với vận tốc $\\vec{v} = (3\\,\\mathrm{m/s})\\hat{i}$.',
        subparts: [
          {
            id: 'EPN1096-DE01-q5-a',
            label: 'Ý a · Lực Lorentz có dấu F_y và bán kính quỹ đạo R',
            points: 0.5,
            prompt:
              'Đặt từ trường đều $B_z = 0.5\\,\\mathrm{T}$. Tính thành phần lực $F_y$ (kèm dấu) và bán kính quỹ đạo tròn $R$.',
            solutionMarkdownLatex: [
              '$\\vec{F} = q(\\vec{v}\\times\\vec{B}) \\implies F_y = -q v_x B_z = -(-2\\times 10^{-6})(3)(0.5) = +3\\times 10^{-6}\\,\\mathrm{N} = +3\\,\\mu\\mathrm{N}$.',
              '$R = \\frac{m |v_x|}{|q B_z|} = \\frac{10^{-3}\\times 3}{2\\times 10^{-6}\\times 0.5} = 3000\\,\\mathrm{m}$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi tính đúng F_y = +3 µN có dấu và bán kính R = 3000 m.',
          },
          {
            id: 'EPN1096-DE01-q5-b',
            label: 'Ý b · Chuyển động khi tắt từ trường (B_z = 0)',
            points: 0.25,
            prompt: 'Quỹ đạo của hạt đổi thế nào nếu tắt từ trường ($B_z = 0$)?',
            solutionMarkdownLatex: [
              'Khi $B_z = 0$, $F_y = 0$, hạt chuyển động **thẳng đều** dọc theo vận tốc ban đầu.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi kết luận đúng hạt chuyển động thẳng đều khi B_z = 0.',
          },
          {
            id: 'EPN1096-DE01-q5-c',
            label: 'Ý c · Điều kiện đối xứng định luật Ampère cho dây thẳng dài',
            points: 0.5,
            prompt:
              'Nêu điều kiện đối xứng để áp dụng định luật Ampère tính cảm ứng từ của dây dẫn thẳng rất dài mang dòng $I = 5\\,\\mathrm{A}$.',
            solutionMarkdownLatex: [
              'Do đối xứng trụ quanh dây thẳng dài vô hạn, đường sức là đường tròn đồng tâm và độ lớn $B_\\varphi$ chỉ phụ thuộc $r$, tiếp tuyến với vòng tròn Ampère.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi trình bày đúng tính đối xứng trụ và hướng tiếp tuyến của B_φ trên vòng Ampère.',
          },
          {
            id: 'EPN1096-DE01-q5-d',
            label: 'Ý d · Tính cảm ứng từ B_φ tại r = 0.1 m',
            points: 0.5,
            prompt:
              'Tính cảm ứng từ $B_\\varphi$ tại khoảng cách $r = 0.1\\,\\mathrm{m}$ ($\\mu_0 \\approx 1.256637\\times 10^{-6}\\,\\mathrm{T\\cdot m/A}$).',
            solutionMarkdownLatex: [
              '$$B_\\varphi(2\\pi r) = \\mu_0 I \\implies B_\\varphi = \\frac{\\mu_0 I}{2\\pi r} \\approx \\frac{1.256637\\times 10^{-6}\\times 5}{2\\pi \\times 0.1} \\approx 1.00\\times 10^{-5}\\,\\mathrm{T} = 10.00\\,\\mu\\mathrm{T}$$',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi áp dụng μ₀I/(2πr) và tính đúng B_φ ≈ 10.00 µT.',
          },
        ],
      },
      {
        id: 'EPN1096-DE01-q6',
        title: 'Câu 6 · Cảm ứng Faraday–Lenz & Mạch tự cảm RL (1.75 điểm)',
        topicTag: 'Ch. 9–10 · Faraday & Tự cảm RL',
        totalPoints: 1.75,
        contextMarkdownLatex:
          'Xét hai bài toán cảm ứng điện từ độc lập với quy ước pháp tuyến dương cố định.',
        subparts: [
          {
            id: 'EPN1096-DE01-q6-a',
            label: 'Ý a · Tính suất điện động cảm ứng Faraday–Lenz có dấu',
            points: 0.5,
            prompt:
              'Cuộn dây gồm $N = 10$ vòng có từ thông qua mỗi vòng biến thiên đều từ $0.02\\,\\mathrm{Wb}$ lên $0.05\\,\\mathrm{Wb}$ trong $0.1\\,\\mathrm{s}$ (dọc pháp tuyến dương). Tính suất điện động cảm ứng $\\mathcal{E}$.',
            solutionMarkdownLatex: [
              '$$\\mathcal{E} = -N\\frac{\\Phi_2 - \\Phi_1}{\\Delta t} = -10 \\times \\frac{0.05 - 0.02}{0.1} = -3\\,\\mathrm{V}$$',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi thay đúng công thức Faraday–Lenz và tính ra −3 V.',
          },
          {
            id: 'EPN1096-DE01-q6-b',
            label: 'Ý b · Ý nghĩa dấu của định luật Lenz',
            points: 0.25,
            prompt: 'Giải thích ý nghĩa dấu âm của kết quả $\\mathcal{E} = -3\\,\\mathrm{V}$ vừa tính.',
            solutionMarkdownLatex: [
              'Dấu âm biểu thị suất điện động cảm ứng có xu hướng sinh dòng điện ngược chiều nắm tay phải của pháp tuyến dương nhằm chống lại độ tăng từ thông.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.25đ khi giải thích đúng chiều chống lại độ tăng từ thông theo quy tắc nắm tay phải.',
          },
          {
            id: 'EPN1096-DE01-q6-c',
            label: 'Ý c · Hằng số thời gian τ, dòng i và điện áp v_L trong mạch RL',
            points: 0.5,
            prompt:
              'Mắc cuộn cảm $L = 0.5\\,\\mathrm{H}$ nối tiếp điện trở $R = 10\\,\\Omega$ và nguồn $V_s = 20\\,\\mathrm{V}$ ($I_0 = 0$). Tính hằng số thời gian $\\tau$, dòng điện $i$ và điện áp $v_L$ tại $t = 0.05\\,\\mathrm{s}$.',
            solutionMarkdownLatex: [
              '$\\tau = \\frac{L}{R} = \\frac{0.5}{10} = 0.05\\,\\mathrm{s}$; dòng xác lập $I_\\infty = \\frac{20}{10} = 2\\,\\mathrm{A}$.',
              'Tại $t = 0.05\\,\\mathrm{s} = \\tau$: $i(0.05) = 2(1 - e^{-1}) \\approx 1.2642\\,\\mathrm{A}$; $v_L(0.05) = 20 e^{-1} \\approx 7.36\\,\\mathrm{V}$.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi tính đúng τ = 0.05 s, i(0.05) ≈ 1.264 A và v_L(0.05) ≈ 7.36 V.',
          },
          {
            id: 'EPN1096-DE01-q6-d',
            label: 'Ý d · Năng lượng từ trường xác lập W_L',
            points: 0.5,
            prompt: 'Tính năng lượng từ trường tích lũy trong cuộn cảm ở chế độ xác lập $W_L$.',
            solutionMarkdownLatex: [
              'Năng lượng từ trường xác lập: $W_L = \\frac{1}{2} L I_\\infty^2 = \\frac{1}{2}(0.5)(2^2) = 1.0\\,\\mathrm{J}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tính đúng W_L = 1.0 J.',
          },
        ],
      },
    ],
  },
  {
    id: 'EPN1096-DE02',
    code: 'EPN1096-DE02',
    title: 'Đề luyện Tự luận 02 · AC, Sóng điện từ, Quang học & Vật lí Hiện đại (Ch. 11–17)',
    durationMinutes: 90,
    semesterLabel: 'Đề luyện biên soạn theo học liệu · 100% Tự luận',
    description:
      'Đề luyện biên soạn theo học liệu UET Vật lí đại cương 2 (Ch. 11–17): Mạch RLC & biến áp, Sóng EM & áp suất bức xạ, Snell & Young, Màng mỏng & nhiễu xạ, Quang điện & Compton, de Broglie & Heisenberg.',
    mcqQuestions: [],
    writtenProblems: [
      {
        id: 'EPN1096-DE02-q1',
        title: 'Câu 1 · Mạch RLC nối tiếp cộng hưởng & Máy biến áp lý tưởng (1.50 điểm)',
        topicTag: 'Ch. 11 · AC RLC & Biến áp',
        totalPoints: 1.5,
        contextMarkdownLatex:
          'Xét nguồn điện xoay chiều hình sin trạng thái xác lập và bài toán truyền tải công suất.',
        subparts: [
          {
            id: 'EPN1096-DE02-q1-a',
            label: 'Ý a · Tần số góc ω và cảm kháng/dung kháng X_L, X_C',
            points: 0.25,
            prompt:
              'Mạch nối tiếp gồm $R = 10\\,\\Omega, L = 0.1\\,\\mathrm{H}, C = 0.001\\,\\mathrm{F}$ đặt vào hiệu điện thế hiệu dụng $V_{\\mathrm{rms}} = 20\\,\\mathrm{V}$, tần số $f = \\frac{100}{2\\pi}\\,\\mathrm{Hz}$. Tính $\\omega, X_L, X_C$.',
            solutionMarkdownLatex: [
              '$\\omega = 2\\pi f = 100\\,\\mathrm{rad/s} \\implies X_L = \\omega L = 10\\,\\Omega$, $X_C = \\frac{1}{\\omega C} = 10\\,\\Omega$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi tính đúng ω = 100 rad/s và X_L = X_C = 10 Ω.',
          },
          {
            id: 'EPN1096-DE02-q1-b',
            label: 'Ý b · Tổng trở Z, dòng I_rms và công suất trung bình P',
            points: 0.5,
            prompt: 'Tính tổng trở $Z$, cường độ hiệu dụng $I_{\\mathrm{rms}}$ và công suất trung bình $P$.',
            solutionMarkdownLatex: [
              'Vì $X_L = X_C$ nên $Z = R = 10\\,\\Omega$, $I_{\\mathrm{rms}} = \\frac{20}{10} = 2\\,\\mathrm{A}$ và $P = I_{\\mathrm{rms}}^2 R = 40\\,\\mathrm{W}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tính đúng Z = 10 Ω, I_rms = 2 A và P = 40 W.',
          },
          {
            id: 'EPN1096-DE02-q1-c',
            label: 'Ý c · Số vòng dây N₂ và dòng sơ cấp I₁ của biến áp lý tưởng',
            points: 0.5,
            prompt:
              'Một máy biến áp lý tưởng có cuộn sơ cấp $N_1 = 200$ vòng nối với nguồn AC $V_1 = 220\\,\\mathrm{V}$, cuộn thứ cấp cấp cho tải dòng $I_2 = 2\\,\\mathrm{A}$ ở điện áp $V_2 = 110\\,\\mathrm{V}$. Tìm $N_2$ và $I_1$.',
            solutionMarkdownLatex: [
              '$N_2 = N_1\\frac{V_2}{V_1} = 200\\times \\frac{110}{220} = 100$ vòng; công suất bảo toàn $V_1 I_1 = V_2 I_2 \\implies I_1 = 1\\,\\mathrm{A}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tìm đúng N₂ = 100 vòng và I₁ = 1 A.',
          },
          {
            id: 'EPN1096-DE02-q1-d',
            label: 'Ý d · Lý do máy biến áp không biến đổi được điện áp DC',
            points: 0.25,
            prompt: 'Giải thích vì sao máy biến áp không biến đổi được điện áp DC không đổi.',
            solutionMarkdownLatex: [
              'Cảm ứng điện từ đòi hỏi $d\\Phi/dt \\ne 0$; dòng DC ổn định tạo từ thông không đổi nên $\\mathcal{E}_2 = 0$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi nêu đúng dΦ/dt = 0 với điện áp DC ổn định.',
          },
        ],
      },
      {
        id: 'EPN1096-DE02-q2',
        title: 'Câu 2 · Sóng phẳng điện từ, Poynting & Áp suất bức xạ (1.75 điểm)',
        topicTag: 'Ch. 12 · Sóng EM',
        totalPoints: 1.75,
        contextMarkdownLatex:
          'Dùng tốc độ ánh sáng chân không $c = 299\\,792\\,458\\,\\mathrm{m/s}$ và $\\varepsilon_0 = 8.8541878\\times 10^{-12}\\,\\mathrm{F/m}$.',
        subparts: [
          {
            id: 'EPN1096-DE02-q2-a',
            label: 'Ý a · Xác định hướng vectơ cảm ứng từ B',
            points: 0.25,
            prompt:
              'Sóng phẳng trong chân không truyền theo chiều $+x$, tại một thời điểm vectơ điện trường hướng theo $+y$. Xác định hướng của vectơ cảm ứng từ $\\vec{B}$.',
            solutionMarkdownLatex: [
              'Theo quy tắc $\\vec{E}\\times\\vec{B}$ cùng chiều truyền $+x$: $\\hat{j}\\times\\hat{k} = \\hat{i}$ nên $\\vec{B}$ hướng dọc trục **$+z$**.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi xác định đúng hướng +z từ quy tắc E × B.',
          },
          {
            id: 'EPN1096-DE02-q2-b',
            label: 'Ý b · Tính biên độ cảm ứng từ B₀ theo µT',
            points: 0.5,
            prompt: 'Biết biên độ điện trường $E_0 = 300\\,\\mathrm{V/m}$, tính biên độ $B_0$ (theo $\\mu\\mathrm{T}$).',
            solutionMarkdownLatex: [
              '$$B_0 = \\frac{E_0}{c} = \\frac{300}{299\\,792\\,458} \\approx 1.00\\times 10^{-6}\\,\\mathrm{T} = 1.00\\,\\mu\\mathrm{T}$$',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tính đúng B₀ = E₀/c ≈ 1.00 µT.',
          },
          {
            id: 'EPN1096-DE02-q2-c',
            label: 'Ý c · Cường độ sóng trung bình I',
            points: 0.5,
            prompt: 'Tính cường độ trung bình $I$ của sóng có $E_0 = 300\\,\\mathrm{V/m}$.',
            solutionMarkdownLatex: [
              'Cường độ sóng $E_0 = 300\\,\\mathrm{V/m}$: $I = \\frac{1}{2}\\varepsilon_0 c E_0^2 \\approx 119.37\\,\\mathrm{W/m^2}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tính đúng I ≈ 119.37 W/m².',
          },
          {
            id: 'EPN1096-DE02-q2-d',
            label: 'Ý d · So sánh áp suất bức xạ hấp thụ và phản xạ hoàn toàn',
            points: 0.5,
            prompt:
              'Xét một chùm tia cường độ $I\' = 1500\\,\\mathrm{W/m^2}$ chiếu vuông góc lên mặt phản xạ hoàn toàn và mặt hấp thụ hoàn toàn: tính và so sánh hai áp suất bức xạ.',
            solutionMarkdownLatex: [
              'Với chùm $I\' = 1500\\,\\mathrm{W/m^2}$: hấp thụ hoàn toàn cho $p_{\\text{hấp thụ}} = \\frac{I\'}{c} \\approx 5.00\\,\\mu\\mathrm{Pa}$; phản xạ hoàn toàn cho $p_{\\text{phản xạ}} = \\frac{2I\'}{c} \\approx 10.01\\,\\mu\\mathrm{Pa}$ (gấp đôi do biến thiên động lượng đảo chiều).',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi tính đúng hai giá trị 5.00 µPa, 10.01 µPa và giải thích hệ số 2.',
          },
        ],
      },
      {
        id: 'EPN1096-DE02-q3',
        title: 'Câu 3 · Định luật Snell, Phản xạ toàn phần & Giao thoa Young (1.75 điểm)',
        topicTag: 'Ch. 13–14 · Snell & Young',
        totalPoints: 1.75,
        contextMarkdownLatex:
          'Mọi góc tới và góc khúc xạ đo so với pháp tuyến mặt phân cách.',
        subparts: [
          {
            id: 'EPN1096-DE02-q3-a1',
            label: 'Ý a1 · Góc tới giới hạn phản xạ toàn phần θ_c',
            points: 0.25,
            prompt:
              'Chiếu tia sáng từ thủy tinh ($n_1 = 1.5$) ra không khí ($n_2 = 1$). Tính góc tới giới hạn $\\theta_c$.',
            solutionMarkdownLatex: [
              'Góc giới hạn: $\\sin\\theta_c = \\frac{n_2}{n_1} = \\frac{1}{1.5} \\implies \\theta_c \\approx 41.81^\\circ$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi tính đúng θ_c ≈ 41.81°.',
          },
          {
            id: 'EPN1096-DE02-q3-a2',
            label: 'Ý a2 · Kiểm tra chế độ truyền ở góc tới θ_i = 50°',
            points: 0.5,
            prompt:
              'Với góc tới $\\theta_i = 50^\\circ$ từ thủy tinh ($n_1 = 1.5$) ra không khí ($n_2 = 1$), kiểm tra định luật Snell và kết luận chế độ truyền tia sáng.',
            solutionMarkdownLatex: [
              'Vì $\\theta_i = 50^\\circ > \\theta_c$ ($n_1\\sin 50^\\circ = 1.5\\sin 50^\\circ \\approx 1.149 > 1$), xảy ra **phản xạ toàn phần**, không tồn tại tia khúc xạ thực sang không khí.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi kiểm tra sin θ_t > 1 (hoặc θ_i > θ_c) và kết luận phản xạ toàn phần.',
          },
          {
            id: 'EPN1096-DE02-q3-b',
            label: 'Ý b · Điều kiện góc nhỏ phụ thuộc bậc m và khoảng vân Young i',
            points: 0.5,
            prompt:
              'Thí nghiệm giao thoa khe Young dùng $\\lambda = 600\\,\\mathrm{nm}$, khoảng cách hai khe $d = 0.5\\,\\mathrm{mm}$ và màn quan sát đặt cách $L = 2\\,\\mathrm{m}$. Kiểm tra điều kiện góc nhỏ theo bậc $m = 2$ (không chỉ $d \\ll L$) và tính khoảng vân tâm $i$.',
            solutionMarkdownLatex: [
              'Ngoài điều kiện hình học $d = 0.5\\,\\mathrm{mm} \\ll L = 2\\,\\mathrm{m}$, phép gần đúng góc nhỏ cho vân bậc $m$ còn đòi hỏi $|m\\lambda/d| \\ll 1$ (tương đương $|y_2|/L \\ll 1$). Với $m = 2$: $|m\\lambda/d| = \\frac{2\\times 600\\times 10^{-9}}{0.5\\times 10^{-3}} = 0.0024 \\ll 1$ nên $\\sin\\theta \\approx \\tan\\theta = y/L$ hợp lệ (nếu $|m\\lambda/d| \\ge 1$ thì bậc $m$ không tồn tại).',
              '$$i = \\frac{\\lambda L}{d} = \\frac{600\\times 10^{-9}\\times 2}{0.5\\times 10^{-3}} = 2.4\\,\\mathrm{mm}$$',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi nêu đúng điều kiện phụ thuộc bậc |mλ/d| ≪ 1 (hoặc |y_2|/L ≪ 1) cùng d ≪ L và tính đúng i = 2.4 mm.',
          },
          {
            id: 'EPN1096-DE02-q3-c',
            label: 'Ý c · Vị trí vân sáng bậc 2 và đối chiếu |y₂|/L',
            points: 0.5,
            prompt: 'Tính vị trí vân sáng bậc $2$ trên màn và kiểm tra lại tỷ số góc $|y_2|/L$.',
            solutionMarkdownLatex: [
              '$$y_2 = 2 i = 4.8\\,\\mathrm{mm}; \\qquad \\frac{|y_2|}{L} = \\frac{4.8\\times 10^{-3}}{2} = 0.0024 \\ll 1$$',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi tính đúng y₂ = 4.8 mm và kiểm tra |y₂|/L = 0.0024 ≪ 1.',
          },
        ],
      },
      {
        id: 'EPN1096-DE02-q4',
        title: 'Câu 4 · Giao thoa Màng mỏng & Nhiễu xạ một khe Fraunhofer (1.50 điểm)',
        topicTag: 'Ch. 14–15 · Màng mỏng & Nhiễu xạ',
        totalPoints: 1.5,
        contextMarkdownLatex:
          'Xét ánh sáng đơn sắc chiếu vuông góc lên màng mỏng và trường xa Fraunhofer qua một khe.',
        subparts: [
          {
            id: 'EPN1096-DE02-q4-a',
            label: 'Ý a · Đếm số lần đảo pha tại hai mặt màng mỏng',
            points: 0.25,
            prompt:
              'Màng chiết suất $n = 1.5$ đặt trong không khí ($n_1 = n_2 = 1$). Đếm số lần đảo pha tại hai bề mặt phản xạ khi chiếu gần như vuông góc.',
            solutionMarkdownLatex: [
              'Mặt 1 ($1 \\to 1.5$): đảo pha $+\\pi$ ($1$ lần); Mặt 2 ($1.5 \\to 1$): không đảo pha ($0$ lần) $\\implies$ tổng **1** lần đảo pha.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi đếm đúng tổng 1 lần đảo pha.',
          },
          {
            id: 'EPN1096-DE02-q4-b',
            label: 'Ý b · Hiệu pha tổng modulo 2π và kết luận giao thoa phản xạ',
            points: 0.5,
            prompt:
              'Cho bề dày $t = 100\\,\\mathrm{nm}$ và bước sóng chân không $\\lambda_0 = 600\\,\\mathrm{nm}$. Tính hiệu pha tổng modulo $2\\pi$ và kết luận cực đại hay cực tiểu phản xạ.',
            solutionMarkdownLatex: [
              '$\\Delta\\varphi = \\frac{4\\pi n t}{\\lambda_0} + \\pi = \\frac{4\\pi(1.5)(100)}{600} + \\pi = 2\\pi \\equiv 0\\pmod{2\\pi}$ $\\implies$ tia phản xạ cho **cực đại** tăng cường.',
            ].join('\n\n'),
            gradingNotes:
              'Chấm trọn +0.50đ khi tính đúng Δφ = 2π ≡ 0 mod 2π và kết luận cực đại phản xạ.',
          },
          {
            id: 'EPN1096-DE02-q4-c',
            label: 'Ý c · Vị trí vân tối bậc nhất nhiễu xạ một khe',
            points: 0.5,
            prompt:
              'Chiếu ánh sáng $\\lambda = 400\\,\\mathrm{nm}$ vuông góc qua khe hẹp bề rộng $a = 0.20\\,\\mathrm{mm}$ tới màn cách $L = 2\\,\\mathrm{m}$. Tính chính xác vị trí vân tối bậc nhất ($m = 1$) trên màn.',
            solutionMarkdownLatex: [
              'Điều kiện cực tiểu một khe: $a\\sin\\theta_1 = 1\\cdot\\lambda \\implies \\sin\\theta_1 = \\frac{400\\times 10^{-9}}{0.20\\times 10^{-3}} = 0.002$.',
              'Tọa độ trên màn: $y_1 = L\\tan(\\arcsin(0.002)) = 4.000008\\,\\mathrm{mm} \\approx 4.00\\,\\mathrm{mm}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi viết đúng a sin θ = mλ và tính đúng y₁ ≈ 4.00 mm.',
          },
          {
            id: 'EPN1096-DE02-q4-d',
            label: 'Ý d · Điều kiện tồn tại vân tối bậc m trên màn hữu hạn',
            points: 0.25,
            prompt: 'Nêu điều kiện cần và đủ để bậc tối $m$ còn cắt được màn ở khoảng cách hữu hạn $L$.',
            solutionMarkdownLatex: [
              'Điều kiện cắt màn ở khoảng cách hữu hạn là $|\\sin\\theta_m| = \\frac{m\\lambda}{a} < 1$ (khi $= 1$ tia đi song song màn).',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi nêu đúng điều kiện mλ/a < 1.',
          },
        ],
      },
      {
        id: 'EPN1096-DE02-q5',
        title: 'Câu 5 · Hiệu ứng Quang điện, Tia X hãm & Dịch Compton (1.75 điểm)',
        topicTag: 'Ch. 16 · Photon & Quang điện',
        totalPoints: 1.75,
        contextMarkdownLatex:
          'Dùng $h = 6.62607015\\times 10^{-34}\\,\\mathrm{J\\cdot s}$, $e = 1.602176634\\times 10^{-19}\\,\\mathrm{C}$, $m_e = 9.1093837\\times 10^{-31}\\,\\mathrm{kg}$.',
        subparts: [
          {
            id: 'EPN1096-DE02-q5-a',
            label: 'Ý a · Kiểm tra ngưỡng phát xạ cho photon 2 eV',
            points: 0.25,
            prompt:
              'Chiếu chùm photon năng lượng $2\\,\\mathrm{eV}$ vào tấm kim loại có công thoát $A = 3\\,\\mathrm{eV}$. Có xảy ra hiện tượng quang điện không? Giải thích.',
            solutionMarkdownLatex: [
              'Với photon $2\\,\\mathrm{eV} < A = 3\\,\\mathrm{eV}$: dưới ngưỡng, **không có electron phát xạ**.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi chỉ ra 2 eV < A = 3 eV nên không phát xạ.',
          },
          {
            id: 'EPN1096-DE02-q5-b',
            label: 'Ý b · Động năng cực đại và thế hãm với photon 5 eV',
            points: 0.5,
            prompt:
              'Chiếu tiếp chùm photon $5\\,\\mathrm{eV}$ vào kim loại $A = 3\\,\\mathrm{eV}$. Tính động năng cực đại $K_{\\max}$ và thế hãm $V_h$.',
            solutionMarkdownLatex: [
              'Với photon $5\\,\\mathrm{eV} \\ge 3\\,\\mathrm{eV}$: có phát xạ với $K_{\\max} = 5 - 3 = 2\\,\\mathrm{eV}$ và thế hãm $V_h = 2\\,\\mathrm{V}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tính đúng K_max = 2 eV và V_h = 2 V.',
          },
          {
            id: 'EPN1096-DE02-q5-c',
            label: 'Ý c · Bước sóng cắt ngắn nhất của ống tia X',
            points: 0.5,
            prompt: 'Tính bước sóng nhỏ nhất $\\lambda_{\\min}$ (theo $\\mathrm{pm}$) của ống tia X hoạt động ở $U = 50\\,\\mathrm{kV}$.',
            solutionMarkdownLatex: [
              '$\\lambda_{\\min} = \\frac{hc}{eU} = \\frac{6.62607015\\times 10^{-34}\\times 299792458}{1.602176634\\times 10^{-19}\\times 50000} \\approx 24.80\\,\\mathrm{pm}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tính đúng λ_min ≈ 24.80 pm.',
          },
          {
            id: 'EPN1096-DE02-q5-d',
            label: 'Ý d · Độ dịch bước sóng Compton cực đại tại θ = 180°',
            points: 0.5,
            prompt: 'Tính độ dịch bước sóng Compton $\\Delta\\lambda$ khi photon tán xạ ngược chiều ($\\theta = 180^\\circ$).',
            solutionMarkdownLatex: [
              'Tại $\\theta = 180^\\circ$: $\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos 180^\\circ) = 2\\lambda_C \\approx 4.85\\,\\mathrm{pm}$.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tính đúng Δλ(180°) = 2λ_C ≈ 4.85 pm.',
          },
        ],
      },
      {
        id: 'EPN1096-DE02-q6',
        title: 'Câu 6 · Bước sóng de Broglie & Hệ thức bất định Heisenberg (1.75 điểm)',
        topicTag: 'Ch. 17 · Sóng vật chất & Bất định',
        totalPoints: 1.75,
        contextMarkdownLatex:
          'Cho khối lượng nghỉ của electron $m_e = 9.1093837\\times 10^{-31}\\,\\mathrm{kg}$ ($m_e c^2 \\approx 511\\,\\mathrm{keV}$).',
        subparts: [
          {
            id: 'EPN1096-DE02-q6-a',
            label: 'Ý a · Kiểm tra điều kiện phi tương đối tính',
            points: 0.25,
            prompt:
              'Một electron được tăng tốc từ nghỉ qua hiệu điện thế $U = 100\\,\\mathrm{V}$. Chứng minh gần đúng phi tương đối tính là hợp lệ.',
            solutionMarkdownLatex: [
              'Động năng $K = 100\\,\\mathrm{eV} \\ll m_e c^2 \\approx 511\\,\\mathrm{keV}$ nên dùng $p = \\sqrt{2 m_e K}$ hợp lệ.',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.25đ khi so sánh đúng K = 100 eV ≪ m_e c² ≈ 511 keV.',
          },
          {
            id: 'EPN1096-DE02-q6-b',
            label: 'Ý b · Tính bước sóng de Broglie theo nm',
            points: 0.5,
            prompt: 'Tính bước sóng de Broglie $\\lambda$ (theo $\\mathrm{nm}$) của electron tăng tốc qua $U = 100\\,\\mathrm{V}$.',
            solutionMarkdownLatex: [
              '$$\\lambda = \\frac{h}{\\sqrt{2 m_e e U}} \\approx 1.2264\\times 10^{-10}\\,\\mathrm{m} = 0.1226\\,\\mathrm{nm}$$',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tính đúng λ ≈ 0.1226 nm.',
          },
          {
            id: 'EPN1096-DE02-q6-c',
            label: 'Ý c · Cận dưới bất định động lượng tối thiểu Δp_min',
            points: 0.5,
            prompt:
              'Electron bị giam trong miền kích thước $\\Delta x = 0.1\\,\\mathrm{nm}$. Dùng cận chuẩn $\\Delta x \\Delta p_x \\ge \\hbar/2$ để tính độ bất định động lượng tối thiểu $\\Delta p_{\\min}$.',
            solutionMarkdownLatex: [
              '$$\\Delta p_{\\min} = \\frac{h}{4\\pi \\Delta x} = \\frac{6.62607015\\times 10^{-34}}{4\\pi\\times 10^{-10}} \\approx 5.27\\times 10^{-25}\\,\\mathrm{kg\\cdot m/s}$$',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi dùng cận ħ/2 = h/(4π) và tính đúng Δp_min ≈ 5.27×10⁻²⁵ kg·m/s.',
          },
          {
            id: 'EPN1096-DE02-q6-d',
            label: 'Ý d · Kiểm tra tốc độ đặc trưng v_min/c',
            points: 0.5,
            prompt: 'Tính tốc độ đặc trưng $v_{\\min}/c$ tương ứng và đánh giá giới hạn phi tương đối tính.',
            solutionMarkdownLatex: [
              '$v_{\\min} = \\frac{\\Delta p_{\\min}}{m_e} \\approx 5.79\\times 10^5\\,\\mathrm{m/s} \\implies v_{\\min}/c \\approx 1.93\\times 10^{-3} \\ll 1$ (phi tương đối tính vẫn hợp lệ).',
            ].join('\n\n'),
            gradingNotes: 'Chấm trọn +0.50đ khi tính đúng v_min/c ≈ 1.93×10⁻³ ≪ 1 và kết luận hợp lệ.',
          },
        ],
      },
    ],
  },
];
