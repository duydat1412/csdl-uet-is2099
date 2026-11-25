import { ModuleSpec } from '../../domain/types';

export const MAT1052_MODULE_2: ModuleSpec = {
  id: 'mat1052-mod-2',
  order: 2,
  title: 'Tiên đề Xác suất, Độc lập & Định lý Bayes',
  sourceFile: 'Tuan05.pdf · CLO2 (20%)',
  description:
    'Phá giải Nghịch lý De Méré bằng quy tắc phần bù, phân biệt xung khắc vs độc lập, dùng Xác suất toàn phần & Cây Bayes kết hợp lưới Tần suất Tự nhiên tránh bẫy tỷ lệ gốc.',
  lessons: [
    {
      id: 'mat1052-2-1',
      moduleId: 'mat1052-mod-2',
      orderLabel: 'Bài 2.1',
      title: 'Không gian mẫu, Tiên đề & Nghịch lý De Méré',
      subtitle: 'Tuần 05 · Quy tắc Cộng tổng quát, Phần bù 1 - P(Aᶜ) và bẫy cộng thẳng',
      slideRange: 'Tuan5.pdf (tr. 1–28)',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'mat1052-2-1-s1',
          phaseLabel: 'Vấn đề',
          title: 'Sai lầm lịch sử của Hiệp sĩ De Méré (W05-Q01)',
          narrative:
            'De Méré từng nghĩ: mỗi lần gieo xúc xắc có $1/6$ cơ hội ra mặt 6, vậy gieo 4 lần xác suất có ít nhất một mặt 6 phải là $4 \\times 1/6 = 2/3$! Nhưng nếu gieo 7 lần, lẽ nào xác suất lên tới $7/6 > 1$?\n\nChỗ hổng nằm ở chỗ các biến cố *"lần 1 ra 6"* và *"lần 2 ra 6"* **không xung khắc** (vẫn có thể xảy ra đồng thời). Cách tính chuẩn xác luôn dùng **quy tắc phần bù**:\n\n$$P(\\text{ít nhất một mặt 6}) = 1 - \\left(\\frac{5}{6}\\right)^4 \\approx 0.5177$$',
          predictionPrompt: {
            question: 'Với $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, khi nào mới được cộng trực tiếp $P(A) + P(B)$?',
            options: [
              'Khi A và B xung khắc (rời nhau: P(A ∩ B) = 0)',
              'Khi A và B độc lập với nhau',
            ],
            revealNote:
              'Chỉ được cộng trực tiếp khi $A$ và $B$ **xung khắc** ($A \\cap B = \\emptyset$). Nếu $A, B$ độc lập mà $P(A)>0, P(B)>0$ thì $P(A \\cap B) = P(A)P(B) > 0$, tuyệt đối không được bỏ qua phần giao!',
          },
          workbench: {
            kind: 'stats-bayes',
            title: 'Trình Quan sát Phân hoạch Không gian Biến cố',
            statsPreset: { prior: 0.17, sensitivity: 0.9, fpr: 0.1 },
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Gieo 1 con xúc xắc cân đối $4$ lần độc lập. Nếu cộng thẳng $4 \\times \\frac{1}{6}$, ta đang mắc lỗi gì?',
            options: [
              {
                id: 'a',
                label: 'Áp dụng quy tắc cộng cho các biến cố không xung khắc, đếm trùng giao điểm',
                explanation:
                  'Chính xác (W05-Q01 · Tuan5.pdf tr. 11)! Phải dùng biến cố đối: $1 - (5/6)^4$.',
              },
              {
                id: 'b',
                label: 'Vì xúc xắc không đồng chất ở các lần gieo sau',
                explanation:
                  'Xúc xắc vẫn cân đối và các lần gieo vẫn độc lập; lỗi nằm hoàn toàn ở phép cộng đại số sai.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'mat1052-2-2',
      moduleId: 'mat1052-mod-2',
      orderLabel: 'Bài 2.2',
      title: 'Xác suất Có điều kiện & Tính Độc lập',
      subtitle: 'Tuần 05 · Thu hẹp không gian mẫu P(A|B) và phép kiểm tra P(A ∩ B) = P(A)P(B)',
      slideRange: 'Tuan5.pdf (tr. 29–54)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'mat1052-2-2-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Định nghĩa thu hẹp không gian mẫu & Phân biệt Xung khắc vs Độc lập',
          narrative:
            'Khi biết biến cố $B$ ($P(B) > 0$) chắc chắn đã xảy ra, không gian mẫu thu gọn về $B$:\n\n$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$$\n\nHai biến cố $A, B$ **độc lập** khi $P(A \\mid B) = P(A)$, tương đương với $P(A \\cap B) = P(A) \\cdot P(B)$. Hãy nhớ cặp đối lập cực quan trọng: nếu $P(A)>0, P(B)>0$ và $A, B$ **xung khắc**, thì chúng **phụ thuộc hoàn toàn** (xảy ra $A$ thì $B$ chắc chắn bằng $0$).',
          workedExamples: [
            {
              id: 'ex-2-2-cond',
              title: 'Bài tập tính P(A | B) từ bảng hợp & giao',
              problemStatement: 'Cho $P(A) = 0.4,\\; P(B) = 0.5$ và $P(A \\cup B) = 0.7$. Tính $P(A \\mid B)$ và kiểm tra $A, B$ có độc lập không.',
              steps: [
                {
                  label: 'Tìm xác suất giao P(A ∩ B)',
                  markdownLatex: '$P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.4 + 0.5 - 0.7 = 0.2$.',
                },
                {
                  label: 'Tính P(A | B)',
                  markdownLatex: '$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.5} = 0.4$.',
                },
                {
                  label: 'Kiểm tra tính độc lập',
                  markdownLatex: '$P(A) \\cdot P(B) = 0.4 \\times 0.5 = 0.2 = P(A \\cap B) \\implies A, B$ độc lập.',
                },
              ],
              conclusion: 'P(A | B) = 0.4; hai biến cố độc lập.',
            },
          ],
          workbench: {
            kind: 'stats-bayes',
            title: 'Khám phá Thu hẹp Không gian Điều kiện',
            statsPreset: { prior: 0.4, sensitivity: 0.4, fpr: 0.5 },
          },
          challenge: {
            type: 'stats-numeric',
            prompt: 'Cho $P(A) = 0.4,\\; P(B) = 0.5$ và $P(A \\cup B) = 0.7$. Nhập giá trị của $P(A \\mid B)$:',
            targetValue: 0.4,
            tolerance: 0.01,
            precision: 2,
            solutionLatex: 'P(A \\cap B) = 0.4 + 0.5 - 0.7 = 0.2 \\implies P(A \\mid B) = \\frac{0.2}{0.5} = 0.4',
            solutionSummary: 'Đáp số bằng 0.4.',
            commonMistakeHints: [
              {
                wrongValue: 0.5,
                tolerance: 0.02,
                coachMessage: 'Bạn vừa lấy $P(A \\cap B) / P(A) = 0.2/0.4 = 0.5$ (tức tính nhầm $P(B \\mid A)$). Biến cố điều kiện đứng sau dấu gạch là mẫu số $P(B) = 0.5$!',
              },
              {
                wrongValue: 0.2,
                tolerance: 0.02,
                coachMessage: '0.2 mới là xác suất giao $P(A \\cap B)$. Cần chia tiếp cho $P(B) = 0.5$.',
              },
            ],
            hints: ['Tính $P(A \\cap B)$ bằng công thức cộng trước, rồi chia cho $P(B)$.'],
          },
        },
      ],
    },
    {
      id: 'mat1052-2-3',
      moduleId: 'mat1052-mod-2',
      orderLabel: 'Bài 2.3',
      title: 'Công thức Xác suất Toàn phần & Cây Bayes',
      subtitle: 'Tuần 05 · Phân hoạch hệ đầy đủ Hᵢ và bài toán đảo chiều nguyên nhân',
      slideRange: 'Tuan5.pdf (tr. 55–75)',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'mat1052-2-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Xây cây 2 tầng: Tiên nghiệm P(Hᵢ) → Hậu nghiệm P(Hᵢ | E)',
          narrative:
            'Khi một hệ biến cố $H_1, H_2, \\dots, H_k$ đôi một xung khắc và phủ kín $\\Omega$ ($\\sum P(H_i) = 1$), muốn tính xác suất một kết quả $E$ bất kỳ, ta cộng tất cả các nhánh đi tới $E$:\n\n$$P(E) = \\sum_{i=1}^{k} P(H_i) P(E \\mid H_i)$$\n\nVà để hỏi ngược lại *"Biết sản phẩm bị lỗi ($E$), xác suất do Máy II gây ra là bao nhiêu?"*, ta dùng **Định lý Bayes**:\n\n$$P(H_j \\mid E) = \\frac{P(H_j) P(E \\mid H_j)}{\\sum_{i=1}^{k} P(H_i) P(E \\mid H_i)}$$',
          workedExamples: [
            {
              id: 'ex-2-3-bayes',
              title: 'Bài tự luận kinh điển: Phân xưởng 2 máy',
              problemStatement:
                'Máy I làm $40\\%$ tổng sản lượng với tỷ lệ phế phẩm $2\\%$; Máy II làm $60\\%$ với tỷ lệ phế phẩm $5\\%$. Lấy ngẫu nhiên 1 sản phẩm thấy nó bị phế phẩm. Tính xác suất sản phẩm đó do Máy II sản xuất.',
              steps: [
                {
                  label: 'Đặt biến cố hệ đầy đủ',
                  markdownLatex:
                    'Gọi $H_1, H_2$ là biến cố sản phẩm do Máy I, II làm ($P(H_1)=0.4, P(H_2)=0.6$); $E$ là biến cố phế phẩm ($P(E|H_1)=0.02, P(E|H_2)=0.05$).',
                },
                {
                  label: 'Công thức Xác suất Toàn phần',
                  markdownLatex: '$P(E) = 0.4(0.02) + 0.6(0.05) = 0.008 + 0.030 = 0.038$.',
                },
                {
                  label: 'Áp dụng Định lý Bayes',
                  markdownLatex: '$P(H_2 \\mid E) = \\frac{0.030}{0.038} \\approx 0.7895$.',
                },
              ],
              conclusion: 'P(Máy II | Phế phẩm) ≈ 0.7895 (78.95%).',
            },
          ],
          workbench: {
            kind: 'stats-bayes',
            title: 'Mô phỏng Đảo chiều Bayes',
            statsPreset: { prior: 0.6, sensitivity: 0.05, fpr: 0.02 },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Từ bài toán 2 máy trên ($P(H_1)=0.4, P(E|H_1)=0.02;\\; P(H_2)=0.6, P(E|H_2)=0.05$), hãy tính $P(H_2 \\mid E)$ (làm tròn 4 chữ số thập phân):',
            targetValue: 0.7895,
            tolerance: 0.005,
            precision: 4,
            solutionLatex: 'P(H_2 \\mid E) = \\frac{0.6 \\times 0.05}{0.4 \\times 0.02 + 0.6 \\times 0.05} = \\frac{0.030}{0.038} \\approx 0.7895',
            solutionSummary: 'Nhánh Máy II đóng góp 0.030 trong tổng xác suất phế phẩm 0.038, nên hậu nghiệm đạt ~0.7895.',
            commonMistakeHints: [
              {
                wrongValue: 0.038,
                tolerance: 0.003,
                coachMessage: '0.038 là xác suất toàn phần $P(E)$ ở mẫu số! Hãy lấy nhánh $0.6 \\times 0.05 = 0.030$ chia cho $0.038$.',
              },
              {
                wrongValue: 0.03,
                tolerance: 0.003,
                coachMessage: '0.03 mới là xác suất đồng thời $P(H_2 \\cap E)$ (tử số). Cần chia cho tổng $0.038$.',
              },
            ],
            hints: [
              'Mẫu số $P(E) = 0.4 \\times 0.02 + 0.6 \\times 0.05 = 0.038$.',
              'Tử số là $0.6 \\times 0.05$.',
            ],
          },
        },
      ],
    },
    {
      id: 'mat1052-2-4',
      moduleId: 'mat1052-mod-2',
      orderLabel: 'Bài 2.4',
      title: 'Tần suất Tự nhiên & Bẫy Tỷ lệ Gốc (Base-Rate Fallacy)',
      subtitle: 'Tuần 05 · Chuyển công thức khô thành lưới 1.000 người (Y khoa & Vụ Kristen Gilbert)',
      slideRange: 'Tuan5.pdf (tr. 76–93)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'mat1052-2-4-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Test chính xác 99% nhưng người dương tính vẫn có 83% là khỏe mạnh?!',
          narrative:
            'Đây là cú sốc trực giác nổi tiếng nhất môn Xác suất: giả sử bệnh hiếm gặp ở $1\\%$ dân số ($P(B)=0.01$), xét nghiệm có độ nhạy $P(+|B)=99\\%$ và dương tính giả $P(+|B^c)=5\\%$.\n\nNếu bạn nhận kết quả Dương tính (+), đừng hoảng loạn! Hãy nhìn lưới **1.000 người** ở khung bên phải:\n\n- Chỉ có $10$ người thật sự mang bệnh $\\implies 9.9$ người cho dương tính thật ($TP$).\n- Có tới $990$ người khỏe mạnh $\\implies 5\\% \\times 990 = 49.5$ người bị báo nhầm dương tính giả ($FP$)!\n\nSố lượng $FP$ khổng lồ áp đảo $TP$ vì **tỷ lệ nền quá nhỏ**.',
          predictionPrompt: {
            question: 'Nếu người này xét nghiệm lại LẦN 2 độc lập và tiếp tục ra Dương tính (+), niềm tin mắc bệnh sẽ thay đổi thế nào?',
            options: [
              'Vẫn giữ nguyên quanh mức 16.7%',
              'Tăng vọt lên trên 75% vì lấy hậu nghiệm lần 1 làm tiên nghiệm lần 2',
            ],
            revealNote:
              'Bấm thử checkbox **"Dương tính lần 2 độc lập"** ngay ở Bàn thực hành bên phải! Lần 2 khởi đầu với $P(B) \\approx 16.7\\%$ nên kết quả sau xét nghiệm lần 2 vọt lên $\\approx 80\\%$. Đây cũng chính là lập luận Bayesian trong chuỗi chứng cứ vụ **Kristen Gilbert**!',
          },
          workbench: {
            kind: 'stats-bayes',
            title: 'Lưới Tần suất Tự nhiên 1.000 người & Cập nhật Nối tiếp',
            caption: 'Quan sát khối màu hổ phách (FP) áp đảo khối xanh dương (TP) khi tỷ lệ gốc thấp.',
            statsPreset: { prior: 0.01, sensitivity: 0.99, fpr: 0.05 },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Với $P(B) = 0.01,\\; P(+|B) = 0.99,\\; P(+|B^c) = 0.05$, hãy nhập giá trị dự đoán dương $PPV = P(B \\mid +)$ (làm tròn 4 chữ số thập phân):',
            targetValue: 0.1667,
            tolerance: 0.005,
            precision: 4,
            solutionLatex: 'P(B \\mid +) = \\frac{0.01 \\times 0.99}{0.01 \\times 0.99 + 0.99 \\times 0.05} = \\frac{0.0099}{0.0594} \\approx 0.1667',
            solutionSummary: 'Trong 59.4 người dương tính ở quy mô 1.000, chỉ 9.9 người thực sự mắc bệnh (~16.67%).',
            commonMistakeHints: [
              {
                wrongValue: 0.99,
                tolerance: 0.02,
                coachMessage: '0.99 là độ nhạy $P(+ \\mid B)$, đừng đảo ngược công thức thành $P(B \\mid +)$ (lỗi Prosecutor Fallacy)!',
              },
              {
                wrongValue: 0.0594,
                tolerance: 0.003,
                coachMessage: '0.0594 là xác suất dương tính chung $P(+)$ ở mẫu số. Cần lấy $0.0099 / 0.0594$.',
              },
            ],
            hints: [
              'Trên 1.000 người: $TP = 9.9$, $FP = 49.5$.',
              'Tính $\\frac{TP}{TP + FP} = \\frac{9.9}{9.9 + 49.5}$.',
            ],
          },
        },
      ],
    },
  ],
};
