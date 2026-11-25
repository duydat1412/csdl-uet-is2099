import { ModuleSpec } from '../../domain/types';

export const MAT1052_MODULE_6: ModuleSpec = {
  id: 'mat1052-mod-6',
  order: 6,
  title: 'Quan hệ Nhân quả, Thiết kế Thí nghiệm & Mô hình Dự đoán',
  sourceFile: 'Tuan12–15.pdf · CLO4 (20%)',
  description:
    'Phân biệt Tương quan vs Nhân quả qua Phản thực & Biến nhiễu, nắm Hiệu lực Nội tại vs Khái quát, chẩn đoán phần dư & R² hiệu chỉnh và tránh Quá khớp (Overfitting) bằng CV & Logistic.',
  lessons: [
    {
      id: 'mat1052-6-1',
      moduleId: 'mat1052-mod-6',
      orderLabel: 'Bài 6.1',
      title: 'Quan hệ Nhân quả, Kết quả Tiềm năng & Biến Nhiễu (Confounders)',
      subtitle: 'Tuần 12 · Khung phản thực τᵢ = Yᵢ(1) - Yᵢ(0), ATE và bẫy nghiên cứu quan sát',
      slideRange: 'Tuan12.pdf (tr. 1–58)',
      estimatedMinutes: 11,
      steps: [
        {
          id: 'mat1052-6-1-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Vấn đề cơ bản của Suy luận Nhân quả & Biến nhiễu',
          narrative:
            'Để khẳng định can thiệp $T$ **gây ra** kết quả $Y$ ở cá thể $i$, ta cần hiệu ứng $\\tau_i = Y_i(1) - Y_i(0)$. Nhưng ta **không bao giờ quan sát được đồng thời** cả hai thế giới $Y_i(1)$ (đã dùng thuốc) và $Y_i(0)$ (không dùng thuốc) trên cùng một người!\n\nKhi quan sát dữ liệu lúa (Tuần 12) hay thuốc lá, một **biến nhiễu (confounder)** — như *độ màu mỡ của ruộng đất* — vừa làm nông dân chọn giống mới, vừa tự nó kéo năng suất lên, khiến tương quan thuần túy phóng đại hoặc bóp méo hiệu ứng nhân quả thực $ATE = E[Y(1) - Y(0)]$.',
          workbench: {
            kind: 'stats-descriptive',
            title: 'Xem lại Biến nhiễu tạo Nghịch lý Đảo chiều',
            statsPreset: { mode: 'simpson' },
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Nông dân thường trồng giống lúa mới trên các thửa ruộng phì nhiêu nhất, còn giống cũ trên đất xấu. Nếu so sánh trực tiếp năng suất trung bình hai giống, kết luận nào chuẩn xác nhất?',
            options: [
              {
                id: 'a',
                label: 'Chưa thể kết luận giống mới tốt hơn vì Độ phì nhiêu đất là Biến nhiễu (Confounder)',
                explanation:
                  'Chính xác theo Ví dụ 1 (Tuan12.pdf tr. 10)! Sự khác biệt đến từ cả giống lẫn chất lượng đất ban đầu.',
              },
              {
                id: 'b',
                label: 'Kết luận được ngay giống mới ưu việt nếu cỡ mẫu hơn 1.000 thửa ruộng',
                explanation:
                  'Tăng cỡ mẫu không xóa được thiên lệch chọn mẫu (selection bias) trong nghiên cứu quan sát.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'mat1052-6-2',
      moduleId: 'mat1052-mod-6',
      orderLabel: 'Bài 6.2',
      title: 'Thiết kế Thí nghiệm: Ngẫu nhiên hóa, Hiệu lực Nội tại & Khái quát',
      subtitle: 'Tuần 13 · Phân biệt Random Sampling (ra tổng thể) vs Random Assignment (nhân quả)',
      slideRange: 'Tuan13.pdf (tr. 1–74)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'mat1052-6-2-s1',
          phaseLabel: 'Gỡ bẫy',
          title: 'Ma trận 2×2 ăn trọn điểm câu Trắc nghiệm Thiết kế Thí nghiệm',
          narrative:
            'Đây là phân biệt then chốt nhất của **Tuần 13**:\n\n- **Chọn mẫu ngẫu nhiên (Random Sampling)** từ tổng thể $\\implies$ tạo ra **Hiệu lực Khái quát (External Validity)**: suy rộng ra dân số được không?\n- **Phân nhóm ngẫu nhiên (Random Assignment)** vào nhóm Thử/Đối chứng $\\implies$ tạo ra **Hiệu lực Nội tại (Internal Validity)**: có kết luận **Nhân quả** giữa hai nhóm được không?\n\nNgoài ra, nhớ các kỹ thuật làm sạch thí nghiệm: **Phân khối (Blocking)** để kiểm soát yếu tố gây nhiễu đã biết (như lò nung hợp kim khác nhau) và **Làm mù đôi (Double-blind)** + **Giả dược (Placebo)**.',
          predictionPrompt: {
            question: 'Một thí nghiệm tuyển 200 sinh viên tình nguyện ở UET rồi tung đồng xu chia ngẫu nhiên làm 2 nhóm dạy theo phương pháp A và B. Nó có hiệu lực nào?',
            options: [
              'Hiệu lực Nội tại CAO (kết luận được nhân quả trên 200 bạn này), Hiệu lực Khái quát THẤP (chưa suy rộng cho toàn sinh viên cả nước)',
              'Hiệu lực Khái quát CAO vì đã tung đồng xu ngẫu nhiên',
            ],
            revealNote:
              'Rất chuẩn! **Phân nhóm ngẫu nhiên** giải quyết câu hỏi Nhân quả (Nội tại), còn mẫu sinh viên tình nguyện chưa đại diện cho cả nước nên Khái quát thấp!',
          },
          workbench: {
            kind: 'stats-inference',
            title: 'Khám phá Kiểm chứng Hiệu ứng Thử nghiệm',
            statsPreset: { mode: 'power' },
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Khi thử nghiệm hai công thức hợp kim mới và cũ nhưng hai lô lại phải nung ở **hai lò khác nhau** (Ví dụ 1 · Tuan13.pdf), giải pháp thiết kế nào xử lý triệt để nhất sự chênh lệch nhiệt giữa hai lò?',
            options: [
              {
                id: 'a',
                label: 'Phân khối (Blocking) theo từng lò: đặt cả mẫu hợp kim mới và cũ vào CẢ hai lò',
                explanation:
                  'Tuyệt vời! Blocking biến yếu tố "lò nung" thành từng khối đồng nhất, so sánh công bằng hai hợp kim ngay trong cùng một lò.',
              },
              {
                id: 'b',
                label: 'Gộp thêm mẫu vào lò thứ nhất rồi dùng p-value nhỏ hơn 0.01',
                explanation:
                  'Cỡ mẫu hay ngưỡng $\\alpha$ không khử được việc biến "công thức" bị trộn lẫn hoàn toàn với "lò nung".',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'mat1052-6-3',
      moduleId: 'mat1052-mod-6',
      orderLabel: 'Bài 6.3',
      title: 'Chẩn đoán Phần dư, Đa cộng tuyến & Hồi quy Đa biến (R² hiệu chỉnh)',
      subtitle: 'Tuần 14 · Vì sao thêm biến rác làm R² thường tăng nhưng R²_adj lại giảm',
      slideRange: 'Tuan14.pdf (tr. 1–72)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'mat1052-6-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Kiểm tra giả định phần dư & Lựa chọn biến qua R² hiệu chỉnh',
          narrative:
            'Mô hình hồi quy đa biến $\\hat{y} = b_0 + b_1 x_1 + \\dots + b_p x_p$ đọc hệ số $b_j$ theo nguyên tắc **giữ các biến khác cố định**. Để tin cậy suy diễn, đồ thị phần dư $e_i$ cần: tuyến tính quanh $0$, phương sai không đổi (không xòe hình phễu), và các biến dự đoán không bị **đa cộng tuyến** quá mạnh.\n\nKhi chọn mô hình (như bài `stackloss` trong `Tuan14.pdf`): hệ số $R^2$ thông thường luôn tăng dù ta nhét thêm biến rác! Do đó luôn phải dùng **$R^2$ hiệu chỉnh ($R^2_{\\text{adj}}$)** vì nó có hệ số phạt cho số biến $p$.',
          workbench: {
            kind: 'stats-descriptive',
            title: 'Kiểm tra Hình dáng Phần dư trên Biểu đồ Hồi quy',
            statsPreset: { mode: 'regression' },
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Trong ví dụ loại trừ lùi trên dữ liệu `stackloss` (`Tuan14.pdf` tr. 48–49): mô hình đầy đủ cho $R^2_{\\text{adj}} = 0.898$; khi bỏ bớt biến `acid_conc`, $R^2_{\\text{adj}}$ tăng lên $0.899$. Ta nên làm gì?',
            options: [
              {
                id: 'a',
                label: 'Loại biến acid_conc vì mô hình gọn hơn mà R² hiệu chỉnh lại tăng',
                explanation:
                  'Chuẩn xác! Nguyên tắc chọn mô hình tiết kiệm: chỉ giữ biến khi nó cải thiện $R^2_{\\text{adj}}$.',
              },
              {
                id: 'b',
                label: 'Giữ lại acid_conc vì R² chưa hiệu chỉnh ở mô hình đầy đủ cao hơn',
                explanation:
                  '$R^2$ chưa hiệu chỉnh luôn thiên vị mô hình phình to; không dùng để so sánh các mô hình khác số biến.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'mat1052-6-4',
      moduleId: 'mat1052-mod-6',
      orderLabel: 'Bài 6.4',
      title: 'Quá khớp (Overfitting), Cross-Validation & Phân loại Logistic',
      subtitle: 'Tuần 15 · Training RMSE thấp giả tạo vs Test RMSE thực & Sigmoid xác suất',
      slideRange: 'Tuan15.pdf (tr. 1–46)',
      estimatedMinutes: 13,
      steps: [
        {
          id: 'mat1052-6-4-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Đánh giá Tổng quát hóa: k-fold CV & Tính Xác suất Logistic',
          narrative:
            'Trong **Tuần 15**, một đa thức bậc $12$ đạt $RMSE_{\\text{train}} = 0.01$ trên tập huấn luyện nhưng lại nổ tung sai số trên tập kiểm tra — đó là **Quá khớp (Overfitting)** (học vẹt cả nhiễu ngẫu nhiên!). Để đo trung thực năng lực dự đoán, ta chia **Train / Test** hoặc dùng **kiểm định chéo $k$-fold CV**.\n\nKhi biến đích là nhị phân $Y \\in \\{0, 1\\}$, **Hồi quy Logistic** biến tổ hợp tuyến tính $z = b_0 + b_1 x$ thành xác suất $p \\in (0, 1)$ qua hàm sigmoid:\n\n$$\\ln\\left(\\frac{p}{1 - p}\\right) = b_0 + b_1 x \\iff p = \\frac{1}{1 + e^{-(b_0 + b_1 x)}}$$',
          workbench: {
            kind: 'stats-distribution',
            title: 'Liên hệ Đường cong Phân phối Sigmoid & Chuẩn',
            statsPreset: { family: 'normal' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Cho mô hình Hồi quy Logistic dự đoán đậu kỳ thi theo số giờ tự học $x$: $\\ln\\left(\\frac{p}{1 - p}\\right) = -2 + 1.5x$. Tại $x = 2$ giờ, hãy tính xác suất dự đoán $p = \\frac{1}{1 + e^{-z}}$ (biết $e^{-1} \\approx 0.3679$, làm tròn 4 chữ số thập phân):',
            targetValue: 0.7311,
            tolerance: 0.005,
            precision: 4,
            solutionLatex: 'z = -2 + 1.5(2) = 1 \\implies p = \\frac{1}{1 + e^{-1}} \\approx \\frac{1}{1.3679} \\approx 0.7311',
            solutionSummary: 'Với x = 2 giờ học, xác suất dự đoán là 73.11%.',
            commonMistakeHints: [
              {
                wrongValue: 1,
                tolerance: 0.05,
                coachMessage: '1 là giá trị log-odds $z = -2 + 1.5(2)$, KHÔNG phải xác suất $p$! Hãy thế vào $\\frac{1}{1 + e^{-1}}$.',
              },
            ],
            hints: [
              'Bước 1: Tính $z = -2 + 1.5 \\times 2 = 1$.',
              'Bước 2: Áp dụng $p = \\frac{1}{1 + e^{-z}} = \\frac{1}{1 + e^{-1}}$.',
            ],
          },
        },
      ],
    },
  ],
};
