import { ModuleSpec } from '../../domain/types';
import {
  EPN_DIFFRACTION,
  EPN_SNELL_REFRACT,
  EPN_SNELL_TIR,
  EPN_THIN_FILM,
  EPN_YOUNG,
} from './presets';

export const EPN1096_MODULE_5: ModuleSpec = {
  id: 'epn-m5',
  order: 5,
  title: 'Chặng 5 · Quang học (Ch. 13–15)',
  sourceFile: 'Slide Tuần 11–12 (Ch. 13–15) · Tuan11.pdf · Tuan12.pdf',
  description:
    'Định luật Snell, phản xạ toàn phần và phân cực ánh sáng; giao thoa khe Young; đếm đảo pha hai mặt trong màng mỏng; nhiễu xạ một khe Fraunhofer, bao vân và cách tử.',
  lessons: [
    {
      id: 'epn-l5-1',
      moduleId: 'epn-m5',
      orderLabel: '5.1',
      title: 'Khúc xạ Snell, Phản xạ toàn phần & Phân cực',
      subtitle: 'Ch. 13 · Đo góc từ pháp tuyến, góc giới hạn θ_c và Malus / Brewster',
      slideRange: 'Slide Tuần 11 (Ch. 13) & Tuan11.pdf',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'epn-l5-1-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Đo góc từ pháp tuyến chứ không đo từ mặt phân cách',
          narrative:
            'Trong định luật Snell $n_1 \\sin\\theta_i = n_2 \\sin\\theta_t$, mọi góc đều đo so với **pháp tuyến** mặt phân cách. Khi $n_1 > n_2$ và $\\theta_i > \\theta_c = \\arcsin(n_2/n_1)$, vế $\\frac{n_1}{n_2}\\sin\\theta_i > 1$: xảy ra **phản xạ toàn phần** và không tồn tại tia khúc xạ thực.\n\nVề **phân cực**: ánh sáng tự nhiên qua bản phân cực giảm còn $I_1 = I_0 / 2$; qua tiếp bản phân tích lệch góc $\\alpha$ tuân theo **định luật Malus** $I = I_1 \\cos^2\\alpha$. Tại góc tới **Brewster** $\\tan\\theta_B = n_2 / n_1$, tia phản xạ phân cực thẳng hoàn toàn.',
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Phản xạ toàn phần (50°)',
            caption: 'Quan sát n₁ = 1.5, n₂ = 1, θ_i = 50° vượt góc giới hạn 41.81°.',
            physicsPreset: EPN_SNELL_TIR,
          },
        },
        {
          id: 'epn-l5-1-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · So sánh tia khúc xạ và góc giới hạn',
          narrative:
            'Tại đúng góc giới hạn $\\theta_i = \\arcsin(n_2/n_1)$, tia khúc xạ đi sát mặt phân cách ($\\theta_t = 90^\\circ$).',
          workedExamples: [
            {
              id: 'epn-we-5-1',
              title: 'Ví dụ mẫu · Góc tới 30° từ không khí vào thủy tinh n = 1.5',
              problemStatement:
                'Chiếu tia sáng từ không khí ($n_1 = 1$) vào thủy tinh ($n_2 = 1.5$) dưới góc tới $\\theta_i = 30^\\circ$ so với pháp tuyến. Tính góc khúc xạ $\\theta_t$ (độ).',
              steps: [
                {
                  label: 'Bước 1 · Áp dụng định luật Snell',
                  markdownLatex: '$\\sin\\theta_t = \\frac{n_1}{n_2}\\sin 30^\\circ = \\frac{1}{1.5}\\times 0.5 = \\frac{1}{3}$.',
                },
                {
                  label: 'Bước 2 · Đổi rad sang độ',
                  markdownLatex: '$\\theta_t = \\arcsin(1/3) \\approx 19.47^\\circ$.',
                },
              ],
              conclusion: 'Tia khúc xạ lại gần pháp tuyến với $\\theta_t \\approx 19.47^\\circ$.',
            },
          ],
        },
        {
          id: 'epn-l5-1-s3',
          phaseLabel: 'Thực hành',
          title: 'Tính góc khúc xạ từ không khí vào thủy tinh n = 1.5',
          narrative:
            'Dùng Lab Quang học bên phải ($n_1 = 1, n_2 = 1.5, \\theta_i = 30^\\circ$) và kiểm tra giá trị góc khúc xạ theo độ.',
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Khúc xạ Snell',
            physicsPreset: EPN_SNELL_REFRACT,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Chiếu tia từ không khí ($n_1 = 1$) vào thủy tinh ($n_2 = 1.5$) với $\\theta_i = 30^\\circ$. Tính góc khúc xạ $\\theta_t$ theo độ (làm tròn $2$ chữ số):',
            targetValue: 19.47,
            tolerance: 0.02,
            unitLabel: '°',
            precision: 2,
            solutionLatex: '\\theta_t = \\arcsin\\left(\\frac{1}{1.5}\\sin 30^\\circ\\right) \\approx 19.47^\\circ',
            solutionSummary: 'Áp dụng Snell cho $\\sin\\theta_t = 1/3 \\Rightarrow \\theta_t \\approx 19.47^\\circ$.',
            commonMistakeHints: [
              {
                wrongValue: 35.26,
                tolerance: 0.2,
                coachMessage:
                  '$35.26^\\circ$ ứng với $\\theta_i = 60^\\circ$ (do đọc góc so với mặt phân cách thay vì pháp tuyến!).',
              },
            ],
            hints: [
              'Nhớ máy tính bỏ túi đang ở chế độ DEG khi dùng $\\sin 30^\\circ$.',
              'Tính $\\arcsin(0.5 / 1.5)$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l5-2',
      moduleId: 'epn-m5',
      orderLabel: '5.2',
      title: 'Giao thoa khe Young: Vị trí vân & Khoảng vân',
      subtitle: 'Ch. 14 · Gần đúng góc nhỏ i = λL/d và điều kiện d ≪ L',
      slideRange: 'Slide Tuần 11 (Ch. 14) & Tuan11.pdf',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'epn-l5-2-s1',
          phaseLabel: 'Khám phá',
          title: 'Khoảng vân tăng hay giảm khi đưa màn ra xa hay đổi bước sóng?',
          narrative:
            'Với nguồn kết hợp hai khe cách nhau $d$, màn cách $L \\gg d$ và góc nhỏ ($\\sin\\theta \\approx \\tan\\theta = y/L$), vân sáng bậc $m$ nằm tại $y_m = m\\frac{\\lambda L}{d}$ và khoảng vân không đổi là $i = \\frac{\\lambda L}{d}$.',
          callouts: [
            {
              kind: 'definition',
              title: 'Điều kiện áp dụng công thức khoảng vân đều',
              body: 'Phải có $d \\ll L$ và $y \\ll L$ để $\\sin\\theta \\approx \\tan\\theta$. Đổi đồng nhất $\\lambda$ (nm $\\to 10^{-9}\\,\\mathrm{m}$) và $d$ (mm $\\to 10^{-3}\\,\\mathrm{m}$) về mét trước khi chia.',
              slideSource: 'Slide Tuần 11 (Ch. 14)',
            },
          ],
        },
        {
          id: 'epn-l5-2-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Giao thoa Young với λ = 600 nm, L = 2 m, d = 0.5 mm',
          narrative:
            'Đưa mọi kích thước về SI rồi quy đổi khoảng vân cuối cùng sang $\\mathrm{mm}$ để đọc nhanh vị trí vân trên màn.',
          workedExamples: [
            {
              id: 'epn-we-5-2',
              title: 'Ví dụ mẫu · Tính khoảng vân i cho thí nghiệm Young chuẩn',
              problemStatement:
                'Thí nghiệm Young dùng ánh sáng $\\lambda = 600\\,\\mathrm{nm}$, khoảng cách hai khe $d = 0.5\\,\\mathrm{mm}$, khoảng cách màn $L = 2\\,\\mathrm{m}$. Tính khoảng vân $i$ (mm).',
              steps: [
                {
                  label: 'Bước 1 · Đổi SI',
                  markdownLatex: '$\\lambda = 600\\times 10^{-9}\\,\\mathrm{m}$, $d = 0.5\\times 10^{-3}\\,\\mathrm{m}$.',
                },
                {
                  label: 'Bước 2 · Tính i',
                  markdownLatex:
                    '$i = \\frac{600\\times 10^{-9} \\times 2}{0.5\\times 10^{-3}} = 2.4\\times 10^{-3}\\,\\mathrm{m} = 2.4\\,\\mathrm{mm}$.',
                },
              ],
              conclusion: 'Khoảng vân là $2.4\\,\\mathrm{mm}$.',
            },
          ],
          predictionPrompt: {
            question:
              'Với $\\lambda = 600\\,\\mathrm{nm}, L = 2\\,\\mathrm{m}, d = 0.5\\,\\mathrm{mm}$, nếu giữ $\\lambda, d$ nhưng tăng $L$ từ $2\\,\\mathrm{m}$ lên $4\\,\\mathrm{m}$, khoảng vân thay đổi thế nào?',
            options: [
              'Tăng gấp đôi thành 4.8 mm vì i tỉ lệ thuận L',
              'Giảm một nửa còn 1.2 mm',
            ],
            revealNote: 'Đúng! i = λL/d tỉ lệ thuận với L nên tăng L gấp đôi sẽ nới rộng khoảng vân lên 4.8 mm.',
          },
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Giao thoa Young',
            physicsPreset: EPN_YOUNG,
            revealAfterPrediction: true,
          },
        },
        {
          id: 'epn-l5-2-s3',
          phaseLabel: 'Thực hành',
          title: 'Xác định khoảng vân i theo đơn vị mm',
          narrative:
            'Kiểm chứng khoảng vân ở Lab Quang học bên phải và nhập kết quả theo milimét ($\mathrm{mm}$).',
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Khoảng vân Young',
            physicsPreset: EPN_YOUNG,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Với $\\lambda = 600\\,\\mathrm{nm}, L = 2\\,\\mathrm{m}, d = 0.5\\,\\mathrm{mm}$, tính khoảng vân $i$ (đơn vị $\\mathrm{mm}$):',
            targetValue: 2.4,
            tolerance: 0.01,
            unitLabel: 'mm',
            precision: 1,
            solutionLatex: 'i = \\frac{600\\times 10^{-9}\\cdot 2}{0.5\\times 10^{-3}} = 2.4\\times 10^{-3}\\,\\text{m} = 2.4\\,\\text{mm}',
            solutionSummary: 'Đổi kết quả $0.0024\\,\\mathrm{m}$ sang milimét được $2.4\\,\\mathrm{mm}$.',
            commonMistakeHints: [
              {
                wrongValue: 0.0024,
                tolerance: 0.0005,
                coachMessage: 'Chú ý đơn vị yêu cầu ở ô nhập là **mm** chứ không phải **m** ($0.0024\\,\\mathrm{m} = 2.4\\,\\mathrm{mm}$).',
              },
            ],
            hints: [
              'Dùng $i = \\lambda L / d$.',
              'Nhân thêm $10^3$ để đổi từ $\\mathrm{m}$ sang $\\mathrm{mm}$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l5-3',
      moduleId: 'epn-m5',
      orderLabel: '5.3',
      title: 'Giao thoa Màng mỏng & Đếm đảo pha hai bề mặt',
      subtitle: 'Ch. 14 · Quy tắc nhảy pha +π khi phản xạ từ chiết suất thấp sang cao',
      slideRange: 'Slide Tuần 11 (Ch. 14) & Tuan11.pdf',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'epn-l5-3-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Đừng bao giờ thuộc lòng công thức màng mỏng mà không đếm đảo pha',
          narrative:
            'Khi ánh sáng chiếu gần vuông góc qua hệ 3 môi trường $n_1 \\to n_{\\text{màng}} \\to n_2$, tia phản xạ tại một mặt phân cách bị **đảo pha thêm $\\pi$** nếu gặp môi trường chiết suất **cao hơn**, và giữ nguyên pha ($0$) nếu gặp môi trường chiết suất thấp hơn.\n\n- **0 hoặc 2 lần đảo pha:** cực đại phản xạ khi $2 n_{\\text{màng}} t = m\\lambda_0$.\n- **1 lần đảo pha:** công thức đảo vai trò — cực đại phản xạ khi $2 n_{\\text{màng}} t = (m + \\frac{1}{2})\\lambda_0$.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Mặt phân cách trùng chiết suất không tạo hai tia phản xạ',
              body: 'Nếu $n_1 = n_{\\text{màng}}$ hoặc $n_{\\text{màng}} = n_2$, mặt tương ứng không phản xạ nên không còn giao thoa hai tia.',
              slideSource: 'Slide Tuần 11 (Ch. 14)',
            },
          ],
        },
        {
          id: 'epn-l5-3-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Màng xà phòng trong không khí (n = 1 / 1.5 / 1)',
          narrative:
            'Với hệ $n = 1 / 1.5 / 1$, mặt trên ($1 \\to 1.5$) có 1 lần đảo pha ($+\\pi$), mặt dưới ($1.5 \\to 1$) có 0 lần đảo pha $\\Rightarrow$ tổng **1** lần đảo pha.',
          workedExamples: [
            {
              id: 'epn-we-5-3',
              title: 'Ví dụ mẫu · Màng n = 1.5 dày t = 100 nm với λ₀ = 600 nm',
              problemStatement:
                'Màng mỏng chiết suất $n = 1.5$ nằm trong không khí ($n_1 = n_2 = 1$), dày $t = 100\\,\\mathrm{nm}$, được rọi vuông góc bởi bước sóng $\\lambda_0 = 600\\,\\mathrm{nm}$. Đếm số lần đảo pha và tổng hiệu pha modulo $2\\pi$.',
              steps: [
                {
                  label: 'Bước 1 · Đếm số lần đảo pha phản xạ',
                  markdownLatex: 'Mặt 1 ($1 \\to 1.5$) đảo $\\pi$; Mặt 2 ($1.5 \\to 1$) không đảo $\\Rightarrow$ **1** lần đảo pha.',
                },
                {
                  label: 'Bước 2 · Tính quang lộ và hiệu pha tổng',
                  markdownLatex:
                    '$\\Delta\\varphi = \\frac{4\\pi n t}{\\lambda_0} + \\pi = \\frac{4\\pi(1.5)(100)}{600} + \\pi = \\pi + \\pi = 2\\pi \\equiv 0\\pmod{2\\pi}$.',
                },
              ],
              conclusion: 'Tổng hiệu pha $\\equiv 0\\pmod{2\\pi}$: hai tia phản xạ tăng cường cực đại.',
            },
          ],
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Màng mỏng tới vuông góc',
            physicsPreset: EPN_THIN_FILM,
          },
        },
        {
          id: 'epn-l5-3-s3',
          phaseLabel: 'Thực hành',
          title: 'Tìm bề dày cực tiểu để phản xạ cực đại',
          narrative:
            'Kiểm chứng bằng Lab Màng mỏng bên phải ($n_1 = 1, n_{\\text{màng}} = 1.5, n_2 = 1, \\lambda_0 = 600\\,\\mathrm{nm}$) để tìm bề dày dương nhỏ nhất $t_{\\min}$ cho phản xạ cực đại.',
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Màng mỏng',
            physicsPreset: EPN_THIN_FILM,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Màng $n = 1.5$ trong không khí rọi vuông góc $\\lambda_0 = 600\\,\\mathrm{nm}$. Tính bề dày cực tiểu $t_{\\min} > 0$ để tia phản xạ cho cực đại (đơn vị $\\mathrm{nm}$):',
            targetValue: 100,
            tolerance: 0.5,
            unitLabel: 'nm',
            precision: 0,
            solutionLatex: '2 n t_{\\min} = \\frac{1}{2}\\lambda_0 \\implies t_{\\min} = \\frac{600}{4 \\times 1.5} = 100\\,\\text{nm}',
            solutionSummary:
              'Vì có 1 lần đảo pha ($\\pi$) nên cực đại phản xạ đầu tiên cần quang lộ thêm $\\lambda_0/2$, suy ra $t_{\\min} = 100\\,\\mathrm{nm}$.',
            commonMistakeHints: [
              {
                wrongValue: 200,
                tolerance: 1,
                coachMessage:
                  '$200\\,\\mathrm{nm}$ ứng với công thức không đảo pha $2nt = \\lambda_0$ (lúc đó màng lại **triệt tiêu** phản xạ vì thiếu mất $1$ lần đảo pha $\\pi$!).',
              },
            ],
            hints: [
              'Đếm xem có bao nhiêu mặt làm tia phản xạ đi từ môi trường chiết suất nhỏ sang lớn.',
              'Với 1 lần đảo pha, cực đại đầu tiên thỏa $2 n t_{\\min} = \\lambda_0 / 2$.',
            ],
          },
        },
      ],
    },
    {
      id: 'epn-l5-4',
      moduleId: 'epn-m5',
      orderLabel: '5.4',
      title: 'Nhiễu xạ một khe Fraunhofer, Bao vân & Cách tử',
      subtitle: 'Ch. 15 · Điều kiện tối a sin θ = mλ, giới hạn sin θ ≤ 1 và cách tử d sin θ = mλ',
      slideRange: 'Slide Tuần 12 (Ch. 15) & Tuan12.pdf',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'epn-l5-4-s1',
          phaseLabel: 'Vấn đề',
          title: 'Vân tối một khe dùng sin θ hay tan θ? Còn bậc m = 0 thì sao?',
          narrative:
            'Trong nhiễu xạ một khe Fraunhofer bề rộng $a$ ($L \\gg a$), điều kiện **cực tiểu tối** bậc $m \\in \\mathbb{Z}^+$ ($m \\ge 1$) là $a\\sin\\theta_m = m\\lambda$; $m = 0$ là **cực đại trung tâm sáng** rộng gấp đôi các cực đại phụ! Vị trí chính xác trên màn phẳng là $y_m = L\\tan\\theta_m$ khi $\\frac{m\\lambda}{a} < 1$.\n\nKhi chuyển sang **cách tử nhiễu xạ** có chu kỳ $d$, điều kiện $d\\sin\\theta = m\\lambda$ lại cho vị trí **cực đại chính sáng rất nhọn**, còn giao thoa hai khe Young bị điều biến bởi **bao vân nhiễu xạ** của mỗi khe.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Ngược vai trò công thức: một khe cho CỰC TIỂU, cách tử cho CỰC ĐẠI',
              body: '$a\\sin\\theta = m\\lambda$ ($m \\ge 1$) ở một khe là vân **TỐI**, còn $d\\sin\\theta = m\\lambda$ ở cách tử là vân **SÁNG**. Nếu $\\frac{m\\lambda}{a} = 1$, tia tối đi tiếp tuyến $90^\\circ$ không cắt màn; nếu $> 1$, bậc $m$ không tồn tại.',
              slideSource: 'Slide Tuần 12 (Ch. 15)',
            },
          ],
        },
        {
          id: 'epn-l5-4-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Ví dụ chuẩn · Cực tiểu nhiễu xạ bậc 1 qua khe a = 0.20 mm',
          narrative:
            'Với $a = 0.20\\,\\mathrm{mm}, \\lambda = 400\\,\\mathrm{nm}, L = 2\\,\\mathrm{m}$, tỉ số $\\sin\\theta_1 = \\lambda/a = 0.002$ nên tọa độ màn $y_1 = L\\tan(\\arcsin(0.002)) \\approx 4.000008\\,\\mathrm{mm} \\approx 4\\,\\mathrm{mm}$.',
          workedExamples: [
            {
              id: 'epn-we-5-4',
              title: 'Ví dụ mẫu · Tính vị trí vân tối bậc 1 cách vân sáng trung tâm',
              problemStatement:
                'Chiếu đơn sắc $\\lambda = 400\\,\\mathrm{nm}$ qua một khe hẹp $a = 0.20\\,\\mathrm{mm}$ tới màn cách $L = 2\\,\\mathrm{m}$. Tính khoảng cách từ tâm đến vân tối bậc 1 ($m = 1$).',
              steps: [
                {
                  label: 'Bước 1 · Tính sin θ₁',
                  markdownLatex: '$\\sin\\theta_1 = \\frac{1 \\times 400\\times 10^{-9}}{0.20\\times 10^{-3}} = 0.002$.',
                },
                {
                  label: 'Bước 2 · Tính vị trí chính xác trên màn',
                  markdownLatex:
                    '$y_1 = L\\tan(\\arcsin(0.002)) = 2 \\times 0.002000004 \\approx 0.004000008\\,\\mathrm{m} \\approx 4\\,\\mathrm{mm}$.',
                },
              ],
              conclusion:
                'Vân tối bậc nhất cách tâm $4.000008\\,\\mathrm{mm} \\approx 4\\,\\mathrm{mm}$ (bề rộng vân sáng trung tâm gấp đôi là $8\\,\\mathrm{mm}$).',
            },
          ],
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Nhiễu xạ một khe Fraunhofer',
            physicsPreset: EPN_DIFFRACTION,
          },
        },
        {
          id: 'epn-l5-4-s3',
          phaseLabel: 'Thực hành',
          title: 'Kiểm chứng tọa độ vân tối bậc nhất theo mm',
          narrative:
            'Dùng Bàn thực hành một khe Fraunhofer bên phải ($a = 0.20\\,\\mathrm{mm}, \\lambda = 400\\,\\mathrm{nm}, L = 2\\,\\mathrm{m}, m = 1$) để nhập tọa độ vân tối bậc nhất theo $\\mathrm{mm}$.',
          workbench: {
            kind: 'physics-optics',
            title: 'Lab Quang học · Một khe Fraunhofer',
            physicsPreset: EPN_DIFFRACTION,
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Chiếu $\\lambda = 400\\,\\mathrm{nm}$ qua khe $a = 0.20\\,\\mathrm{mm}$, màn $L = 2\\,\\mathrm{m}$. Nhập khoảng cách từ tâm tới vân tối bậc nhất ($m=1$) theo đơn vị $\\mathrm{mm}$:',
            targetValue: 4,
            tolerance: 0.005,
            unitLabel: 'mm',
            precision: 2,
            solutionLatex: 'y_1 = L\\tan\\left(\\arcsin\\frac{\\lambda}{a}\\right) = 4.000008\\,\\text{mm} \\approx 4\\,\\text{mm}',
            solutionSummary:
              'Vân tối bậc 1 nằm ở $y_1 \\approx 4.00\\,\\mathrm{mm}$ cách tâm vân sáng giữa.',
            commonMistakeHints: [
              {
                wrongValue: 8,
                tolerance: 0.1,
                coachMessage:
                  '$8\\,\\mathrm{mm}$ là **bề rộng toàn vân sáng trung tâm** (từ $-y_1$ đến $+y_1$), còn đề hỏi khoảng cách từ tâm tới vân tối ($y_1 = 4\\,\\mathrm{mm}$).',
              },
            ],
            hints: [
              'Đổi $a = 0.20\\,\\mathrm{mm} = 2\\times 10^{-4}\\,\\mathrm{m}$ và $\\lambda = 4\\times 10^{-7}\\,\\mathrm{m}$.',
              'Nhân thêm $10^3$ để ra đơn vị $\\mathrm{mm}$.',
            ],
          },
        },
      ],
    },
  ],
};
