import { ModuleSpec } from '../../domain/types';
import {
  EPN_DIELECTRIC_CHARGE,
  EPN_DIELECTRIC_VOLTAGE,
  EPN_FIELD_SYMMETRY,
  EPN_GAUSS_SPHERE,
} from './presets';

export const EPN1096_MODULE_1: ModuleSpec = {
  id: 'epn-m1',
  order: 1,
  title: 'Chặng 1 · Điện tĩnh (Ch. 1–4)',
  sourceFile: 'Slide Tuần 01–02 (Ch. 1–4) · BaiTapTuan1.pdf (bài 21.25) · BaiTapTuan2.pdf',
  description:
    'Chồng chất vectơ cường độ điện trường Coulomb, định luật Gauss với đối xứng cầu, công của lực điện - điện thế vô hướng và tụ điện có điện môi trong hai chế độ giữ Q hoặc giữ V.',
  lessons: [
    {
      id: 'epn-l1-1',
      moduleId: 'epn-m1',
      orderLabel: '1.1',
      title: 'Định luật Coulomb & Nguyên lý chồng chất vectơ',
      subtitle: 'Ch. 1 · Phân biệt cộng vectơ E với cộng đại số điện thế V tại điểm đối xứng',
      slideRange: 'Slide Tuần 01 (Ch. 1) & BaiTapTuan1.pdf (tr. 1, mẫu bài 21.25)',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'epn-l1-1-s1',
          phaseLabel: 'Vấn đề',
          title: 'Hai điện tích cùng dấu đặt đối xứng: trường triệt tiêu nhưng điện thế có bằng 0?',
          narrative:
            'Trong các bài toán điện trường tĩnh (Ch. 1, kết hợp bài chuyển động hạt mang điện kiểu `BaiTapTuan1.pdf` tr. 1, bài `21.25` về proton trong điện trường), lỗi phổ biến nhất là gộp chung cách tính **vectơ** $\\vec{E}$ với đại lượng **vô hướng** $V$.\n\nTại trung điểm của hai điện tích $+q$ bằng nhau, hai vectơ điện trường $\\vec{E}_1$ và $\\vec{E}_2$ ngược chiều nên triệt tiêu ($E_x = 0$), nhưng **mọi điện tích dương đều góp điện thế dương** nên tổng điện thế $V$ tại đó tăng gấp đôi.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Bẫy nhầm triệt tiêu vô hướng & hằng số Coulomb',
              body: 'Khi tính kiểm định độ chính xác cao trong Lab, hệ dùng $k = 8.9875517923 \\times 10^9\\,\\mathrm{N\\cdot m^2/C^2}$. Nếu làm tròn vội $k = 9\\times 10^9$, đáp số $18.00\\,\\mathrm{V}$ sẽ lệch khỏi kết quả chuẩn $17.98\\,\\mathrm{V}$.',
              slideSource: 'Slide Tuần 01 (Ch. 1)',
            },
          ],
        },
        {
          id: 'epn-l1-1-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Hai điện tích +1 nC đối xứng qua gốc tọa độ',
          narrative:
            'Nguyên lý chồng chất phát biểu: $\\vec{E} = \\sum_i \\frac{k q_i (\\vec{r} - \\vec{r}_i)}{|\\vec{r} - \\vec{r}_i|^3}$ và $V = \\sum_i \\frac{k q_i}{|\\vec{r} - \\vec{r}_i|}$ (với mốc $V(\\infty) = 0$). Đổi $1\\,\\mathrm{nC} = 10^{-9}\\,\\mathrm{C}$ trước khi thay vào hệ SI.',
          workedExamples: [
            {
              id: 'epn-we-1-1',
              title: 'Ví dụ mẫu · Tính E_x và V tại O(0, 0)',
              problemStatement:
                'Đặt hai điện tích điểm $q_1 = +1\\,\\mathrm{nC}$ tại $(-1, 0)\\,\\mathrm{m}$ và $q_2 = +1\\,\\mathrm{nC}$ tại $(+1, 0)\\,\\mathrm{m}$. Tính $E_x$ và $V$ tại gốc $O(0, 0)$ với $k = 8.9875517923\\times 10^9\\,\\mathrm{N\\cdot m^2/C^2}$.',
              steps: [
                {
                  label: 'Bước 1 · Cộng vectơ thành phần x',
                  markdownLatex:
                    '$\\vec{E}_1$ hướng theo $+x$ với độ lớn $k\\cdot 10^{-9}/1^2$, còn $\\vec{E}_2$ hướng theo $-x$ với cùng độ lớn $\\Rightarrow E_x = 0\\,\\mathrm{V/m}$.',
                },
                {
                  label: 'Bước 2 · Cộng vô hướng điện thế',
                  markdownLatex:
                    'Khoảng cách $r_1 = r_2 = 1\\,\\mathrm{m}$ $\\Rightarrow V = \\frac{k q_1}{r_1} + \\frac{k q_2}{r_2} = 2 \\times 8.9875517923 \\approx 17.9751035846\\,\\mathrm{V}$.',
                },
              ],
              conclusion:
                'Kết quả tại $O$: $E_x = 0\\,\\mathrm{V/m}$, $V \\approx 17.98\\,\\mathrm{V}$ (làm tròn 2 chữ số thập phân).',
            },
          ],
          predictionPrompt: {
            question:
              'Tại gốc $O(0, 0)$ giữa hai điện tích $+1\\,\\mathrm{nC}$ ở $x = \\pm 1\\,\\mathrm{m}$, cặp kết quả nào đúng?',
            options: [
              'E_x = 0 V/m và V > 0 (gần 18 V)',
              'Cả E_x = 0 V/m và V = 0 V do đối xứng',
            ],
            revealNote:
              'Đúng! Điện trường là đại lượng vectơ nên ngược chiều thì triệt tiêu, còn điện thế là vô hướng nên hai đóng góp dương cộng dồn.',
          },
          workbench: {
            kind: 'physics-electrostatics',
            title: 'Lab Điện tĩnh · Chồng chất trường & thế',
            caption: 'Quan sát điểm khảo sát O(0, 0) giữa hai điện tích +1 nC.',
            physicsPreset: EPN_FIELD_SYMMETRY,
            revealAfterPrediction: true,
          },
        },
        {
          id: 'epn-l1-1-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính điện thế tổng tại gốc O (làm tròn 2 chữ số thập phân)',
          narrative:
            'Sử dụng bảng giá trị ở Bàn thực hành Điện tĩnh bên phải, tính tổng điện thế $V$ tại gốc $O(0, 0)$ do hai điện tích $+1\\,\\mathrm{nC}$ đặt tại $(-1, 0)\\,\\mathrm{m}$ và $(+1, 0)\\,\\mathrm{m}$ gây ra.',
          workbench: {
            kind: 'physics-electrostatics',
            title: 'Lab Điện tĩnh · Kiểm tra điện thế tổng',
            physicsPreset: EPN_FIELD_SYMMETRY,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Nhập tổng điện thế $V$ tại $O(0, 0)$ theo đơn vị $\\mathrm{V}$, làm tròn $2$ chữ số thập phân ($k = 8.9875517923\\times 10^9$ SI):',
            targetValue: 17.98,
            tolerance: 0.00495,
            unitLabel: 'V',
            precision: 2,
            solutionLatex:
              'V = 2 \\cdot \\frac{8.9875517923\\times 10^9 \\times 10^{-9}}{1} = 17.9751\\,\\text{V} \\approx 17.98\\,\\text{V}',
            solutionSummary:
              'Hai điện thế cùng dương tại gốc nên cộng trực tiếp cho $17.9751035846\\,\\mathrm{V} \\approx 17.98\\,\\mathrm{V}$.',
            commonMistakeHints: [
              {
                wrongValue: 18,
                tolerance: 0.015,
                coachMessage:
                  'Bạn đang dùng giá trị làm tròn $k = 9\\times 10^9$. Hãy dùng hằng số chuẩn $k = 8.9875517923\\times 10^9$ trong Sổ tay/Lab để đạt $17.98\\,\\mathrm{V}$.',
              },
              {
                wrongValue: 0,
                tolerance: 0.05,
                coachMessage:
                  '$0$ là giá trị của cường độ điện trường $E_x$ do hai vectơ ngược chiều triệt tiêu, còn điện thế $V$ là đại lượng vô hướng không triệt tiêu.',
              },
            ],
            hints: [
              'Đổi $1\\,\\mathrm{nC} = 10^{-9}\\,\\mathrm{C}$ và $r_1 = r_2 = 1\\,\\mathrm{m}$.',
              'Cộng đại số $V = V_1 + V_2 = 2 k q / r$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l1-2',
      moduleId: 'epn-m1',
      orderLabel: '1.2',
      title: 'Điện thông & Định luật Gauss với đối xứng',
      subtitle: 'Ch. 2 · Phân biệt thông lượng tổng qua mặt kín với cường độ trường tại điểm',
      slideRange: 'Slide Tuần 01 (Ch. 2) & BaiTapTuan1.pdf',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'epn-l1-2-s1',
          phaseLabel: 'Khám phá',
          title: 'Khi nào định luật Gauss tính được độ lớn E tại một điểm?',
          narrative:
            'Định luật Gauss $\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{trong}}}{\\varepsilon_0}$ **luôn đúng** cho mọi mặt kín và mọi phân bố điện tích, dù méo hay không đối xứng.\n\nTuy nhiên, chỉ khi tồn tại **đối xứng cao** (cầu, trụ thẳng dài vô hạn, mặt phẳng rộng vô hạn) ta mới đưa được $E$ ra ngoài dấu tích phân. Nếu không có đối xứng, ta vẫn biết tổng thông lượng $\\Phi_E$ nhưng không suy trực tiếp được $E$ tại từng điểm.',
          callouts: [
            {
              kind: 'definition',
              title: 'Ba dạng đối xứng Gauss chuẩn UET',
              body: '1) Mặt cầu tâm $O$: $E = \\frac{k Q_{\\text{trong}}}{r^2}$. 2) Mặt trụ đồng trục dài: $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$. 3) Mặt phẳng đều rộng: $E = \\frac{\\sigma}{2\\varepsilon_0}$.',
              slideSource: 'Slide Tuần 01 (Ch. 2)',
            },
          ],
        },
        {
          id: 'epn-l1-2-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Mặt cầu Gauss bao điện tích +2 nC',
          narrative:
            'Chú ý mối liên hệ chính xác giữa $k$ và $\\varepsilon_0$: $\\varepsilon_0 = \\frac{1}{4\\pi k}$, suy ra $\\frac{Q}{\\varepsilon_0} = 4\\pi k Q$. Khi bỏ chọn đối xứng cầu ở Lab, trường tại điểm sẽ trả về trạng thái chưa xác định trong khi thông lượng tổng vẫn giữ nguyên.',
          workedExamples: [
            {
              id: 'epn-we-1-2',
              title: 'Ví dụ mẫu · Tính điện thông và trường trên mặt cầu bán kính 0.5 m',
              problemStatement:
                'Xét mặt cầu Gauss bán kính $r = 0.5\\,\\mathrm{m}$ bao kín điện tích điểm $Q = +2\\,\\mathrm{nC}$ đặt tại tâm (đối xứng cầu). Tính điện thông $\\Phi_E$ và cường độ điện trường $E(r)$.',
              steps: [
                {
                  label: 'Bước 1 · Điện thông qua mặt kín',
                  markdownLatex:
                    '$\\Phi_E = \\frac{Q}{\\varepsilon_0} = 4\\pi k Q = 4\\pi (8.9875517923\\times 10^9)(2\\times 10^{-9}) \\approx 225.88\\,\\mathrm{N\\cdot m^2/C}$.',
                },
                {
                  label: 'Bước 2 · Điện trường hướng tâm nhờ đối xứng cầu',
                  markdownLatex:
                    '$E = \\frac{\\Phi_E}{4\\pi r^2} = \\frac{k Q}{r^2} = \\frac{8.98755\\times 10^9 \\times 2\\times 10^{-9}}{0.5^2} \\approx 71.90\\,\\mathrm{V/m}$.',
                },
              ],
              conclusion:
                '$\\Phi_E \\approx 225.88\\,\\mathrm{N\\cdot m^2/C}$ không phụ thuộc bán kính $r$, còn $E \\approx 71.90\\,\\mathrm{V/m}$ tỉ lệ nghịch $r^2$.',
            },
          ],
          workbench: {
            kind: 'physics-electrostatics',
            title: 'Lab Điện tĩnh · Gauss mặt cầu',
            caption: 'Thử tắt ô "Có đối xứng cầu" để thấy khác biệt giữa Φ_E và E_r.',
            physicsPreset: EPN_GAUSS_SPHERE,
          },
        },
        {
          id: 'epn-l1-2-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính điện thông tổng qua mặt cầu Gauss',
          narrative:
            'Dựa vào dữ kiện ở Lab bên phải ($Q_{\\text{trong}} = 2\\,\\mathrm{nC}, r = 0.5\\,\\mathrm{m}$), hãy nhập giá trị điện thông tổng $\\Phi_E$.',
          workbench: {
            kind: 'physics-electrostatics',
            title: 'Lab Điện tĩnh · Gauss cầu',
            physicsPreset: EPN_GAUSS_SPHERE,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Tính điện thông tổng $\\Phi_E$ qua mặt cầu kín theo đơn vị $\\mathrm{N\\cdot m^2/C}$, làm tròn $2$ chữ số thập phân:',
            targetValue: 225.88,
            tolerance: 0.05,
            unitLabel: 'N·m²/C',
            precision: 2,
            solutionLatex: '\\Phi_E = \\frac{Q_{\\text{trong}}}{\\varepsilon_0} = 4\\pi k Q \\approx 225.88\\,\\text{N}\\cdot\\text{m}^2/\\text{C}',
            solutionSummary:
              'Với $Q = 2\\times 10^{-9}\\,\\mathrm{C}$ và $\\varepsilon_0 = 1/(4\\pi k)$, $\\Phi_E = 225.8818\\,\\mathrm{N\\cdot m^2/C} \\approx 225.88$.',
            commonMistakeHints: [
              {
                wrongValue: 71.9,
                tolerance: 0.3,
                coachMessage:
                  '$71.90\\,\\mathrm{V/m}$ là cường độ điện trường $E$, chưa nhân với diện tích mặt cầu $4\\pi r^2$.',
              },
            ],
            hints: [
              'Nhớ $\\Phi_E = Q / \\varepsilon_0$, không chia cho $r^2$.',
              'Với $\\varepsilon_0 = 1/(4\\pi k)$, dùng công thức nhanh $\\Phi_E = 4\\pi k Q$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l1-3',
      moduleId: 'epn-m1',
      orderLabel: '1.3',
      title: 'Điện thế, công của lực điện & Dấu điện tích',
      subtitle: 'Ch. 3 · Liên hệ A_AB = q(V_A - V_B) = -ΔW_t và ý nghĩa dấu của q',
      slideRange: 'Slide Tuần 02 (Ch. 3) & BaiTapTuan2.pdf',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'epn-l1-3-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Điện tích âm tự động đi về phía điện thế cao hay thấp?',
          narrative:
            'Điện tích **dương** ($q > 0$) chịu lực $\\vec{F} = q\\vec{E}$ cùng chiều $\\vec{E}$, nên tự chuyển động về nơi có điện thế **giảm** ($A > 0$ khi $V_A > V_B$). Ngược lại, **electron hay điện tích âm** ($q < 0$) chịu lực ngược chiều $\\vec{E}$, tự đi về phía điện thế **tăng**.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Quên dấu của điện tích trong A = q(V_A - V_B)',
              body: 'Trong công thức $A_{AB} = q(V_A - V_B)$, luôn giữ nguyên dấu đại số của $q$ và hiệu $V_{\\text{đầu}} - V_{\\text{cuối}}$. Đổi nhầm thứ tự thành $V_B - V_A$ sẽ đảo ngược hoàn toàn dấu công.',
              slideSource: 'Slide Tuần 02 (Ch. 3)',
            },
          ],
        },
        {
          id: 'epn-l1-3-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Công dịch chuyển điện tích âm giữa hai mặt đẳng thế',
          narrative:
            'Thế năng tĩnh điện của điện tích $q$ tại nơi có điện thế $V$ là $W_t = qV$. Công của lực điện chỉ phụ thuộc điểm đầu và điểm cuối: $A_{AB} = W_{t,A} - W_{t,B} = q(V_A - V_B) = -\\Delta W_t$.',
          workedExamples: [
            {
              id: 'epn-we-1-3',
              title: 'Ví dụ mẫu · Dịch chuyển q = -2 µC từ V_A = 50 V đến V_B = 20 V',
              problemStatement:
                'Tính công của lực điện trường khi đưa điện tích $q = -2\\,\\mu\\mathrm{C}$ từ điểm $A$ có $V_A = 50\\,\\mathrm{V}$ tới điểm $B$ có $V_B = 20\\,\\mathrm{V}$, và độ biến thiên thế năng $\\Delta W_t$.',
              steps: [
                {
                  label: 'Bước 1 · Thay vào công thức giữ dấu',
                  markdownLatex:
                    '$A_{AB} = q(V_A - V_B) = (-2\\times 10^{-6})(50 - 20) = -60\\times 10^{-6}\\,\\mathrm{J} = -60\\,\\mu\\mathrm{J}$.',
                },
                {
                  label: 'Bước 2 · Độ biến thiên thế năng',
                  markdownLatex:
                    '$\\Delta W_t = -A_{AB} = +60\\,\\mu\\mathrm{J}$ (lực điện cản chuyển động, thế năng hệ tăng).',
                },
              ],
              conclusion:
                'Công lực điện $A_{AB} = -60\\,\\mu\\mathrm{J}$ (lực ngoài phải thực hiện công $+60\\,\\mu\\mathrm{J}$ nếu dịch chuyển chậm đều).',
            },
          ],
        },
        {
          id: 'epn-l1-3-s3',
          phaseLabel: 'Thực hành',
          title: 'Bài tập tự tính · Dấu của công lực điện',
          narrative:
            'Áp dụng đúng quy ước $A_{AB} = q(V_A - V_B)$ cho bài toán điện tích âm mới ở khung kiểm tra bên phải.',
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Đưa điện tích $q = -3\\,\\mu\\mathrm{C}$ từ $V_A = 40\\,\\mathrm{V}$ sang $V_B = 10\\,\\mathrm{V}$. Tính công của lực điện $A_{AB}$ (đơn vị $\\mu\\mathrm{J}$):',
            targetValue: -90,
            tolerance: 0.5,
            unitLabel: 'µJ',
            precision: 0,
            solutionLatex: 'A_{AB} = q(V_A - V_B) = (-3\\,\\mu\\text{C})(40 - 10)\\,\\text{V} = -90\\,\\mu\\text{J}',
            solutionSummary:
              'Điện tích âm đi từ thế cao ($40\\,\\mathrm{V}$) sang thế thấp ($10\\,\\mathrm{V}$) ngược chiều lực điện nên công lực điện âm: $-90\\,\\mu\\mathrm{J}$.',
            commonMistakeHints: [
              {
                wrongValue: 90,
                tolerance: 0.5,
                coachMessage:
                  'Bạn đang bỏ mất dấu âm của $q = -3\\,\\mu\\mathrm{C}$ (hoặc đảo ngược thành $V_B - V_A$). Hãy kiểm tra lại chiều lực tác dụng lên điện tích âm!',
              },
            ],
            hints: [
              'Dùng công thức $A_{AB} = q(V_A - V_B)$, đơn vị $(\\mu\\mathrm{C})\\cdot\\mathrm{V} = \\mu\\mathrm{J}$.',
              'Nhân $(-3) \\times (40 - 10)$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l1-4',
      moduleId: 'epn-m1',
      orderLabel: '1.4',
      title: 'Tụ điện, Điện môi & Hai chế độ giữ Q hay giữ V',
      subtitle: 'Ch. 4 · So sánh C = κC_0 khi ngắt nguồn vs nối nguồn không đổi',
      slideRange: 'Slide Tuần 02 (Ch. 4) & BaiTapTuan2.pdf',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'epn-l1-4-s1',
          phaseLabel: 'Vấn đề',
          title: 'Đưa tấm điện môi vào tụ phẳng: năng lượng tăng hay giảm?',
          narrative:
            'Cùng một thao tác lấp đầy chất điện môi hệ số $\\kappa > 1$ vào tụ có $C_0$, câu trả lời phụ thuộc hoàn toàn vào **điều kiện biên của mạch**:\n- Nếu **ngắt nguồn** trước khi đưa điện môi vào: điện tích $Q$ bị cô lập nên không đổi ($Q = Q_0$), khi đó $V = V_0 / \\kappa$ giảm và năng lượng $W = \\frac{Q^2}{2C} = \\frac{W_0}{\\kappa}$ **giảm**.\n- Nếu **vẫn nối nguồn**: hiệu điện thế $V = V_0$ giữ nguyên, nguồn bơm thêm điện tích để $Q = \\kappa Q_0$ tăng $\\kappa$ lần và năng lượng $W = \\frac{1}{2}CV^2 = \\kappa W_0$ **tăng**.',
          workbench: {
            kind: 'physics-electrostatics',
            title: 'Lab Điện tĩnh · Tụ điện môi (giữ Q)',
            caption: 'Quan sát V và W khi C tăng κ = 3 lần trong trạng thái ngắt nguồn.',
            physicsPreset: EPN_DIELECTRIC_CHARGE,
          },
        },
        {
          id: 'epn-l1-4-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · So sánh Q và V với C_0 = 2 µF, V_0 = 10 V, κ = 3',
          narrative:
            'Chọn đúng công thức năng lượng theo đại lượng giữ cố định ($\\frac{Q^2}{2C}$ khi giữ $Q$; $\\frac{1}{2}CV^2$ khi giữ $V$) giúp đọc ngay xu hướng tăng/giảm chỉ trong 1 dòng biến đổi.',
          workedExamples: [
            {
              id: 'epn-we-1-4',
              title: 'Ví dụ mẫu · Đối chiếu chế độ giữ Q và chế độ giữ V',
              problemStatement:
                'Một tụ phẳng không khí $C_0 = 2\\,\\mu\\mathrm{F}$ được tích điện tới $V_0 = 10\\,\\mathrm{V}$, sau đó lấp kín điện môi $\\kappa = 3$. Tính $C$, $Q$, $V$ trong hai trường hợp: (a) ngắt nguồn (giữ $Q$), (b) giữ nguyên nguồn (giữ $V$).',
              steps: [
                {
                  label: 'Bước 1 · Điện dung mới và điện tích ban đầu',
                  markdownLatex:
                    '$Q_0 = C_0 V_0 = 2\\times 10 = 20\\,\\mu\\mathrm{C}$; $C = \\kappa C_0 = 3 \\times 2 = 6\\,\\mu\\mathrm{F}$.',
                },
                {
                  label: 'Bước 2 · Trường hợp (a) giữ Q và (b) giữ V',
                  markdownLatex:
                    '(a) Giữ $Q = 20\\,\\mu\\mathrm{C}$ $\\Rightarrow V = \\frac{20}{6} = \\frac{10}{3}\\,\\mathrm{V}$. (b) Giữ $V = 10\\,\\mathrm{V}$ $\\Rightarrow Q = C V = 6 \\times 10 = 60\\,\\mu\\mathrm{C}$.',
                },
              ],
              conclusion:
                'Giữ $Q$ cho $Q = 20\\,\\mu\\mathrm{C}, V = 10/3\\,\\mathrm{V}$; giữ $V$ cho $Q = 60\\,\\mu\\mathrm{C}$ (gấp 3 lần).',
            },
          ],
        },
        {
          id: 'epn-l1-4-s3',
          phaseLabel: 'Thực hành',
          title: 'Kiểm tra chế độ nối nguồn giữ hiệu điện thế không đổi',
          narrative:
            'Bàn thực hành bên phải đã nạp preset chế độ **Giữ V (nối nguồn)** với $C_0 = 2\\,\\mu\\mathrm{F}$, $V_0 = 10\\,\\mathrm{V}$, $\\kappa = 3$. Hãy xác định điện tích $Q$ mới trên tụ.',
          workbench: {
            kind: 'physics-electrostatics',
            title: 'Lab Điện tĩnh · Tụ điện môi (giữ V)',
            physicsPreset: EPN_DIELECTRIC_VOLTAGE,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Khi nối nguồn giữ $V = 10\\,\\mathrm{V}$ và chèn điện môi $\\kappa = 3$ vào tụ $C_0 = 2\\,\\mu\\mathrm{F}$, điện tích $Q$ mới trên bản tụ là bao nhiêu $\\mu\\mathrm{C}$?',
            targetValue: 60,
            tolerance: 0.1,
            unitLabel: 'µC',
            precision: 0,
            solutionLatex: 'Q = C V_0 = \\kappa C_0 V_0 = 3 \\times 2\\,\\mu\\text{F} \\times 10\\,\\text{V} = 60\\,\\mu\\text{C}',
            solutionSummary:
              'Vì vẫn nối nguồn nên $V = 10\\,\\mathrm{V}$ không đổi; điện dung tăng 3 lần làm $Q = 60\\,\\mu\\mathrm{C}$.',
            commonMistakeHints: [
              {
                wrongValue: 20,
                tolerance: 0.2,
                coachMessage:
                  '$20\\,\\mu\\mathrm{C}$ là điện tích khi đã **ngắt nguồn** (giữ $Q$). Bài này đang giữ $V$ nối nguồn nên nguồn cấp thêm điện tích.',
              },
            ],
            hints: [
              'Tính $C = \\kappa C_0 = 6\\,\\mu\\mathrm{F}$.',
              'Dùng $Q = C V$ với $V = 10\\,\\mathrm{V}$.',
            ],
          },
        },
      ],
    },
  ],
};
