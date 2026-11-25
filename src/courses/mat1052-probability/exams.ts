import { ExamPaperSpec } from '../../platform/types';

export const MAT1052_EXAMS: ExamPaperSpec[] = [
  {
    id: 'mat1052-de01',
    code: 'MAT1052-DE01',
    title: 'Đề thi thử Cuối kỳ Số 01 · Trọng số chuẩn CLO 20-20-40-20',
    durationMinutes: 90,
    semesterLabel: '2026–2027 · HK1 (Trắc nghiệm 3đ + Tự luận 7đ)',
    description:
      'Đề tổng hợp toàn diện 15 tuần UET.MAT1052: Thống kê mô tả/hồi quy (CLO1), Xác suất Bayes & Phân phối (CLO2), Khoảng tin cậy & Kiểm định giả thuyết (CLO3 trọng tâm), Quan hệ nhân quả & Đánh giá mô hình (CLO4).',
    mcqQuestions: [
      {
        id: 'm1-q1',
        topicTag: 'CLO1 · Phân loại biến',
        points: 0.25,
        prompt: 'Trong hồ sơ bệnh án, biến `MucDoNghiemTrong` nhận các nhãn `"Nhe" < "TrungBinh" < "Nang"`. Kiểu biến chính xác là gì?',
        options: [
          { id: 'a', label: 'Phân loại thứ bậc (Categorical Ordinal)', explanation: 'Chính xác: có thứ tự tự nhiên nhưng không có khoảng cách số học đều nhau.' },
          { id: 'b', label: 'Số rời rạc (Numerical Discrete)', explanation: 'Không thể làm phép cộng/trung bình trên nhãn chữ.' },
          { id: 'c', label: 'Phân loại định danh (Nominal)', explanation: 'Có trật tự rõ rệt nên thuộc nhóm Ordinal.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm1-q2',
        topicTag: 'CLO1 · Chống nhiễu & Ngoại lai',
        points: 0.25,
        prompt: 'Một mẫu lương nhân viên bị lệch phải cực mạnh do vài giám đốc có thu nhập gấp 30 lần phần còn lại. Cặp đo lường nên báo cáo là gì?',
        options: [
          { id: 'a', label: 'Mean và Độ lệch chuẩn $s$', explanation: 'Cả $\\bar{x}$ lẫn $s$ đều bị các ngoại lai lớn kéo lệch mạnh.' },
          { id: 'b', label: 'Trung vị (Median) và $IQR$', explanation: 'Chính xác: cả Median và $IQR = Q_3 - Q_1$ đều bền vững trước ngoại lai ở đuôi.' },
          { id: 'c', label: 'Phương sai mẫu $s^2$ và Hệ số tương quan $r$', explanation: 'Phương sai thậm chí còn khuếch đại bình phương khoảng cách ngoại lai.' },
        ],
        correctOptionId: 'b',
      },
      {
        id: 'm1-q3',
        topicTag: 'CLO1 · Hồi quy OLS',
        points: 0.25,
        prompt: 'Mô hình $\\hat{y} = 40 + 3.2x$ dự đoán điểm thi từ số giờ học $x$. Một bạn học $5$ giờ đạt $60$ điểm. Phần dư $e$ bằng bao nhiêu?',
        options: [
          { id: 'a', label: '$-4$', explanation: 'Nhớ công thức $e = y - \\hat{y}$ (Thực tế trừ Dự đoán), không lấy ngược dấu.' },
          { id: 'b', label: '$+4$', explanation: 'Chính xác! $\\hat{y} = 40 + 3.2(5) = 56 \\implies e = 60 - 56 = +4$.' },
          { id: 'c', label: '$56$', explanation: '$56$ là giá trị dự đoán $\\hat{y}$, chưa trừ khỏi điểm thực $60$.' },
        ],
        correctOptionId: 'b',
      },
      {
        id: 'm1-q4',
        topicTag: 'CLO2 · Xác suất cơ bản',
        points: 0.25,
        prompt: 'Hai biến cố $A, B$ có $P(A) = 0.4 > 0,\\; P(B) = 0.5 > 0$ và **xung khắc** nhau. Khẳng định nào đúng?',
        options: [
          { id: 'a', label: '$A$ và $B$ cũng độc lập nhau', explanation: 'Vì $P(A\\cap B)=0 \\neq P(A)P(B)=0.2$, hai biến cố xung khắc không thể độc lập!' },
          { id: 'b', label: '$P(A \\cup B) = 0.9$', explanation: 'Chính xác: xung khắc nên $P(A \\cap B) = 0 \\implies P(A \\cup B) = 0.4 + 0.5 = 0.9$.' },
          { id: 'c', label: '$P(A \\mid B) = 0.4$', explanation: 'Khi $B$ đã xảy ra, $A$ chắc chắn không xảy ra nên $P(A \\mid B) = 0$.' },
        ],
        correctOptionId: 'b',
      },
      {
        id: 'm1-q5',
        topicTag: 'CLO2 · Biến ngẫu nhiên',
        points: 0.25,
        prompt: 'Cho $X, Y$ độc lập với $\\text{Var}(X) = 9,\\; \\text{Var}(Y) = 16$. Tính độ lệch chuẩn $SD(X - Y)$:',
        options: [
          { id: 'a', label: '$5$', explanation: 'Chính xác! $\\text{Var}(X - Y) = \\text{Var}(X) + \\text{Var}(Y) = 9 + 16 = 25 \\implies SD = \\sqrt{25} = 5$.' },
          { id: 'b', label: '$\\sqrt{7}$', explanation: 'Không được lấy hiệu hai phương sai! Phương sai của hiệu vẫn cộng dồn.' },
          { id: 'c', label: '$25$', explanation: '$25$ là Phương sai $\\text{Var}(X - Y)$, cần lấy căn bậc hai để ra $SD$.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm1-q6',
        topicTag: 'CLO2 · CLT',
        points: 0.25,
        prompt: 'Lấy mẫu ngẫu nhiên $n = 100$ từ tổng thể lệch mạnh có $\\mu = 20, \\sigma = 5$. Độ lệch chuẩn của trung bình mẫu $\\bar{X}$ xấp xỉ bao nhiêu?',
        options: [
          { id: 'a', label: '$5$', explanation: '$5$ là độ lệch chuẩn từng cá thể $\\sigma$.' },
          { id: 'b', label: '$0.5$', explanation: 'Chính xác! Theo CLT, $SE(\\bar{X}) = \\sigma / \\sqrt{n} = 5 / \\sqrt{100} = 0.5$.' },
          { id: 'c', label: '$0.05$', explanation: 'Phải chia cho $\\sqrt{n} = 10$, không chia cho $n = 100$.' },
        ],
        correctOptionId: 'b',
      },
      {
        id: 'm1-q7',
        topicTag: 'CLO3 · Diễn giải Khoảng tin cậy',
        points: 0.25,
        prompt: 'Khi tăng cỡ mẫu từ $n = 25$ lên $n = 100$ (giữ nguyên độ tin cậy $95\\%$ và $s$), độ rộng khoảng tin cậy $CI$ thay đổi thế nào?',
        options: [
          { id: 'a', label: 'Hẹp đi gần một nửa (chia cho $\\sqrt{4} = 2$)', explanation: 'Chính xác! Sai số biên tỷ lệ nghịch với $\\sqrt{n}$, nhân 4 cỡ mẫu giúp sai số biên giảm 2 lần.' },
          { id: 'b', label: 'Hẹp đi 4 lần', explanation: 'Mẫu số chứa $\\sqrt{n}$ chứ không phải $n$.' },
          { id: 'c', label: 'Rộng gấp đôi', explanation: 'Tăng cỡ mẫu giúp ước lượng chính xác hơn (khoảng hẹp hơn).' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm1-q8',
        topicTag: 'CLO3 · p-value & Sai lầm',
        points: 0.25,
        prompt: 'Kiểm định cho $p$-value $= 0.08$ với mức ý nghĩa $\\alpha = 0.05$. Kết luận nào đúng chuẩn UET?',
        options: [
          { id: 'a', label: 'Chứng minh được $H_0$ chắc chắn đúng 100%', explanation: 'Không bác bỏ $H_0$ không đồng nghĩa chứng minh $H_0$ đúng.' },
          { id: 'b', label: 'Chưa đủ bằng chứng thống kê để bác bỏ $H_0$ ở mức ý nghĩa $5\\%$', explanation: 'Chính xác! Vì $p = 0.08 \\ge \\alpha = 0.05$.' },
          { id: 'c', label: 'Phải giảm $\\alpha$ xuống $0.01$ để bác bỏ được $H_0$', explanation: 'Giảm $\\alpha$ càng khiến ngưỡng bác bỏ khắt khe hơn nữa.' },
        ],
        correctOptionId: 'b',
      },
      {
        id: 'm1-q9',
        topicTag: 'CLO3 · Chọn kiểm định',
        points: 0.25,
        prompt: 'Đo cân nặng của $30$ học sinh **trước và sau** một chương trình dinh dưỡng. Phép kiểm định phù hợp nhất là gì?',
        options: [
          { id: 'a', label: 'Kiểm định $t$ hai mẫu độc lập', explanation: 'Hai lần đo lấy trên cùng 30 học sinh nên có tương quan từng cặp.' },
          { id: 'b', label: 'Kiểm định $t$ ghép cặp (Paired $t$-test) trên hiệu số $d_i$', explanation: 'Chính xác! Mỗi học sinh là một cặp đo Trước–Sau.' },
          { id: 'c', label: 'Kiểm định $\\chi^2$ mức độ phù hợp', explanation: 'Cân nặng là biến số liên tục, không phải bảng đếm tần số phân loại.' },
        ],
        correctOptionId: 'b',
      },
      {
        id: 'm1-q10',
        topicTag: 'CLO3 · Kiểm định Chi-bình phương',
        points: 0.25,
        prompt: 'Kiểm định $\\chi^2$ tính độc lập trên bảng tần số có $3$ hàng và $4$ cột. Bậc tự do $df$ bằng bao nhiêu?',
        options: [
          { id: 'a', label: '$12$', explanation: '$3 \\times 4$ là tổng số ô.' },
          { id: 'b', label: '$6$', explanation: 'Chính xác! $df = (r - 1)(c - 1) = (3 - 1)(4 - 1) = 6$.' },
          { id: 'c', label: '$11$', explanation: 'Công thức $(k - 1)$ chỉ dùng cho kiểm định Goodness-of-Fit 1 chiều.' },
        ],
        correctOptionId: 'b',
      },
      {
        id: 'm1-q11',
        topicTag: 'CLO4 · Hiệu lực Thiết kế',
        points: 0.25,
        prompt: 'Trong thiết kế thí nghiệm, **Phân nhóm ngẫu nhiên (Random Assignment)** giúp đảm bảo trực tiếp điều gì?',
        options: [
          { id: 'a', label: 'Hiệu lực Nội tại (cân bằng biến nhiễu để suy luận nhân quả)', explanation: 'Chính xác (Tuan13.pdf)! Còn Random Sampling phục vụ Hiệu lực Khái quát.' },
          { id: 'b', label: 'Hiệu lực Khái quát ra toàn bộ dân số thế giới', explanation: 'Hiệu lực Khái quát phụ thuộc vào Random Sampling (lấy mẫu ngẫu nhiên đại diện).' },
          { id: 'c', label: 'Loại bỏ hoàn toàn sai số đo lường dụng cụ', explanation: 'Phân nhóm cân bằng đặc trưng hai nhóm, không sửa sai số vật lý của máy đo.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm1-q12',
        topicTag: 'CLO4 · Quá khớp & Hồi quy đa biến',
        points: 0.25,
        prompt: 'Một mô hình đa thức bậc 12 đạt $RMSE_{\\text{train}} = 0.01$ nhưng $RMSE_{\\text{test}} = 4.80$. Hiện tượng này là gì?',
        options: [
          { id: 'a', label: 'Thiếu khớp (Underfitting)', explanation: 'Thiếu khớp có sai số cao ở CẢ hai tập train và test.' },
          { id: 'b', label: 'Quá khớp (Overfitting)', explanation: 'Chính xác (Tuan15.pdf)! Mô hình học thuộc cả nhiễu của tập huấn luyện nên tổng quát hóa kém.' },
          { id: 'c', label: 'Phương sai mẫu nhỏ bất thường', explanation: 'Đây là biểu hiện kinh điển của overfitting cần phát hiện bằng tập Test hoặc $k$-fold CV.' },
        ],
        correctOptionId: 'b',
      },
    ],
    writtenProblems: [
      {
        id: 'm1-w1',
        title: 'Câu 1 (Tự luận CLO2): Xác suất Bayes & Phân phối Chuẩn',
        topicTag: 'CLO2 · 2.0 điểm',
        totalPoints: 2.0,
        contextMarkdownLatex:
          'Một nhà máy phần mềm dùng 2 mô-đun kiểm lỗi tự động: mô-đun $A$ xử lý $60\\%$ mã nguồn với tỷ lệ sót lỗi $1\\%$, mô-đun $B$ xử lý $40\\%$ còn lại với tỷ lệ sót lỗi $3\\%$. Thời gian chạy một bộ kiểm thử tuân theo phân phối chuẩn $T \\sim N(50,\\; 4^2)$ giây (biết $\\Phi(1.5) = 0.9332$).',
        subparts: [
          {
            id: 'm1-w1-a',
            label: 'Ý 1.1',
            points: 1.0,
            prompt:
              'Chọn ngẫu nhiên 1 tệp mã nguồn. Tính xác suất tệp đó bị sót lỗi; và nếu biết tệp bị sót lỗi, tính xác suất lỗi thuộc phần do mô-đun $B$ xử lý.',
            solutionMarkdownLatex: [
              'Gọi $A, B$ là biến cố tệp do mô-đun A, B xử lý ($P(A)=0.6, P(B)=0.4$); $L$ là biến cố sót lỗi ($P(L|A)=0.01, P(L|B)=0.03$).',
              '',
              '$$P(L) = P(A)P(L|A) + P(B)P(L|B) = 0.6(0.01) + 0.4(0.03) = 0.006 + 0.012 = 0.018$$',
              '',
              'Theo định lý Bayes:',
              '$$P(B \\mid L) = \\frac{0.012}{0.018} = \\frac{2}{3} \\approx 0.6667$$',
            ].join('\n'),
            gradingNotes: '0.5đ cho xác suất toàn phần P(L) = 0.018; 0.5đ cho Bayes P(B|L) ≈ 0.6667.',
          },
          {
            id: 'm1-w1-b',
            label: 'Ý 1.2',
            points: 1.0,
            prompt: 'Tính xác suất một lần chạy bộ kiểm thử tốn nhiều hơn $56$ giây ($P(T > 56)$).',
            solutionMarkdownLatex: [
              'Chuẩn hóa về $Z \\sim N(0, 1)$:',
              '$$z = \\frac{56 - 50}{4} = 1.5$$',
              '$$P(T > 56) = 1 - \\Phi(1.5) = 1 - 0.9332 = 0.0668$$',
            ].join('\n'),
            gradingNotes: '0.5đ chuẩn hóa z = 1.5; 0.5đ tính đúng phần bù 1 - 0.9332 = 0.0668.',
          },
        ],
      },
      {
        id: 'm1-w2',
        title: 'Câu 2 (Tự luận CLO3): Khoảng tin cậy & Kiểm định Trung bình (4 bước UET)',
        topicTag: 'CLO3 · 3.0 điểm',
        totalPoints: 3.0,
        contextMarkdownLatex:
          'Khảo sát thời gian phản hồi API (ms) của $n = 25$ yêu cầu độc lập thu được trung bình mẫu $\\bar{x} = 105$ ms và độ lệch chuẩn mẫu $s = 10$ ms (chưa biết $\\sigma$, giả thiết dữ liệu xấp xỉ chuẩn). Cho $t_{0.025,\\; 24} = 2.064$.',
        subparts: [
          {
            id: 'm1-w2-a',
            label: 'Ý 2.1',
            points: 1.5,
            prompt: 'Lập Khoảng tin cậy $95\\%$ cho thời gian phản hồi trung bình $\\mu$ của hệ thống.',
            solutionMarkdownLatex: [
              'Vì chưa biết $\\sigma$, dùng phân phối Student-$t$ với $df = 25 - 1 = 24$ ($t_{0.025, 24} = 2.064$):',
              '$$SE = \\frac{s}{\\sqrt{n}} = \\frac{10}{\\sqrt{25}} = 2 \\text{ ms}$$',
              '$$ME = 2.064 \\times 2 = 4.128 \\text{ ms}$$',
              '$$CI_{95\\%} = [105 - 4.128,\\; 105 + 4.128] = [100.872,\\; 109.128] \\text{ ms}$$',
            ].join('\n'),
            gradingNotes: '0.5đ chọn đúng t và df=24; 0.5đ tính SE=2 và ME=4.128; 0.5đ kết luận khoảng [100.872, 109.128].',
          },
          {
            id: 'm1-w2-b',
            label: 'Ý 2.2',
            points: 1.5,
            prompt:
              'Với mức ý nghĩa $\\alpha = 0.05$, trình bày đủ 4 bước kiểm định giả thuyết xem thời gian phản hồi trung bình có khác $100$ ms hay không.',
            solutionMarkdownLatex: [
              '**Bước 1**: Đặt $H_0: \\mu = 100$ và $H_a: \\mu \\neq 100$ (2 đuôi).',
              '',
              '**Bước 2**: Dùng One-sample $t$-test, $df = 24$ (chưa biết $\\sigma$, mẫu chuẩn).',
              '',
              '**Bước 3**: $t = \\frac{105 - 100}{10 / \\sqrt{25}} = 2.50$. Vì $|t| = 2.50 > t_{0.025, 24} = 2.064$ ($p \\approx 0.0196 < 0.05$).',
              '',
              '**Bước 4**: Bác bỏ $H_0$. Ở mức ý nghĩa $5\\%$, có đủ bằng chứng thời gian phản hồi API trung bình khác $100$ ms.',
            ].join('\n'),
            gradingNotes: 'Mỗi bước 0.25đ–0.5đ: đủ cặp giả thuyết trên μ, tính t = 2.50, so sánh đúng 2.064 và kết luận theo ngữ cảnh.',
          },
        ],
      },
      {
        id: 'm1-w3',
        title: 'Câu 3 (Tự luận CLO3 + CLO4): Kiểm định χ² Độc lập & Phân tích Nhân quả',
        topicTag: 'CLO3 + CLO4 · 2.0 điểm',
        totalPoints: 2.0,
        contextMarkdownLatex:
          'Bảng theo dõi $N = 200$ sinh viên về việc dùng chế độ Focus Tunnel (`Có`: $100$ bạn; `Không`: $100$ bạn) và kết quả đạt điểm A (`Đạt A` vs `Chưa đạt A`): Nhóm `Có` có $45$ bạn Đạt A, $55$ Chưa đạt A; Nhóm `Không` có $25$ Đạt A, $75$ Chưa đạt A. Biết $\\chi^2_{0.05,\\; 1} = 3.841$.',
        subparts: [
          {
            id: 'm1-w3-a',
            label: 'Ý 3.1',
            points: 1.25,
            prompt: 'Thực hiện kiểm định $\\chi^2$ tính độc lập ở mức ý nghĩa $\\alpha = 0.05$.',
            solutionMarkdownLatex: [
              '$H_0$: Việc dùng Focus Tunnel và kết quả Đạt A độc lập; $H_a$: Hai biến có liên hệ phụ thuộc.',
              '',
              'Tổng đạt A $= 45 + 25 = 70$; Tổng chưa đạt $= 130$. Tần số kỳ vọng: $E_{11} = E_{21} = \\frac{100 \\times 70}{200} = 35 \\ge 5$; $E_{12} = E_{22} = \\frac{100 \\times 130}{200} = 65 \\ge 5$.',
              '',
              '$$\\chi^2 = \\frac{(45-35)^2}{35} + \\frac{(55-65)^2}{65} + \\frac{(25-35)^2}{35} + \\frac{(75-65)^2}{65} = \\frac{200}{35} + \\frac{200}{65} \\approx 5.714 + 3.077 = 8.791$$',
              '',
              'Với $df = (2-1)(2-1) = 1$, vì $\\chi^2 = 8.791 > 3.841$, bác bỏ $H_0$. Có liên hệ có ý nghĩa thống kê.',
            ].join('\n'),
            gradingNotes: '0.5đ tính đúng bảng kỳ vọng 35 và 65; 0.5đ tính χ² ≈ 8.791; 0.25đ kết luận đúng với df=1.',
          },
          {
            id: 'm1-w3-b',
            label: 'Ý 3.2',
            points: 0.75,
            prompt:
              'Nếu dữ liệu trên thu thập từ khảo sát tự nguyện (sinh viên tự chọn bật Focus Tunnel chứ không phân nhóm ngẫu nhiên), ta có kết luận được Focus Tunnel **gây ra** điểm cao không? Nêu 1 biến nhiễu tiềm ẩn.',
            solutionMarkdownLatex: [
              '**Không** thể kết luận ngay quan hệ nhân quả vì đây là **nghiên cứu quan sát** (thiếu phân nhóm ngẫu nhiên). Biến nhiễu tiêu biểu: *mức độ chăm chỉ / nền tảng học lực sẵn có* khiến sinh viên vốn siêng năng vừa chủ động bật Focus Tunnel vừa thi tốt hơn.',
            ].join('\n'),
            gradingNotes: '0.5đ giải thích thiếu Random Assignment; 0.25đ nêu biến nhiễu hợp lý.',
          },
        ],
      },
    ],
  },
  {
    id: 'mat1052-de02',
    code: 'MAT1052-DE02',
    title: 'Đề thi thử Cuối kỳ Số 02 · Tình huống Thực chiến & Bẫy Tự luận',
    durationMinutes: 90,
    semesterLabel: '2026–2027 · HK1 (Trắc nghiệm 3đ + Tự luận 7đ)',
    description:
      'Đề rèn phản xạ bẫy thi cuối kỳ MAT1052: Boxplot Tukey, Tần suất tự nhiên Kristen Gilbert, Nhị thức/Poisson, Cỡ mẫu tối thiểu, Kiểm định Z 1 mẫu (Bài dầu thực vật Tuần 11) & Hồi quy Logistic.',
    mcqQuestions: [
      {
        id: 'm2-q1',
        topicTag: 'CLO1 · Hàng rào Tukey',
        points: 0.25,
        prompt: 'Cho $Q_1 = 20$ và $Q_3 = 32$. Ngưỡng **rào trên** để xác định điểm ngoại lai theo quy tắc Boxplot là bao nhiêu?',
        options: [
          { id: 'a', label: '$50$', explanation: 'Chính xác! $IQR = 32 - 20 = 12 \\implies \\text{Upper Fence} = 32 + 1.5(12) = 50$.' },
          { id: 'b', label: '$44$', explanation: 'Phải nhân $IQR$ với $1.5$, không nhân với $1.0$.' },
          { id: 'c', label: '$12$', explanation: '$12$ mới là khoảng tứ phân vị $IQR$.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q2',
        topicTag: 'CLO1 · Nghịch lý Simpson',
        points: 0.25,
        prompt: 'Khi tách dữ liệu thành 2 tầng theo giới tính, tỷ lệ đỗ của Nam cao hơn Nữ ở CẢ hai ngành A và B, nhưng khi gộp chung toàn trường tỷ lệ của Nữ lại cao hơn. Nguyên nhân là gì?',
        options: [
          { id: 'a', label: 'Nghịch lý Simpson do phân bổ cỡ mẫu lệch vào ngành có tỷ lệ đỗ khác nhau', explanation: 'Chính xác!' },
          { id: 'b', label: 'Do hai biến độc lập hoàn toàn', explanation: 'Ngành học chính là biến nhiễu tương quan với cả giới tính và xác suất đỗ.' },
          { id: 'c', label: 'Sai số làm tròn ở bước tính trung vị', explanation: 'Đây là phép tính tỷ lệ cộng gộp, không phải trung vị.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q3',
        topicTag: 'CLO1 · Hệ số tương quan r',
        points: 0.25,
        prompt: 'Nếu giữ nguyên bảng dữ liệu và đổi đơn vị biến $x$ từ **mét** sang **centimét** (nhân $100$), hệ số tương quan Pearson $r$ thay đổi ra sao?',
        options: [
          { id: 'a', label: 'Không đổi ($r$ bất biến dưới biến đổi tuyến tính dương)', explanation: 'Chính xác! $r$ được chuẩn hóa không đơn vị; chỉ có độ dốc $b_1$ mới chia $100$.' },
          { id: 'b', label: 'Tăng gấp $100$ lần', explanation: '$r$ luôn bị chặn trong $[-1, 1]$.' },
          { id: 'c', label: 'Giảm đi $100$ lần', explanation: 'Biến chuẩn hóa $z_x$ tự triệt tiêu hằng số nhân dương.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q4',
        topicTag: 'CLO2 · Base-rate Fallacy',
        points: 0.25,
        prompt: 'Trong sàng lọc một bệnh hiếm gặp ($0.5\\%$), xét nghiệm có dương tính giả $4\\%$ và độ nhạy $98\\%$. Vì sao $P(\\text{Bệnh} \\mid +)$ lại thấp hơn nhiều so với $98\\%$?',
        options: [
          { id: 'a', label: 'Vì tỷ lệ mắc bệnh nền $P(\\text{Bệnh})$ quá nhỏ nên số ca dương tính giả từ nhóm khỏe rất đông', explanation: 'Chính xác! Trên 1.000 người chỉ có ~5 người bệnh nhưng tới ~40 người khỏe bị báo dương giả.' },
          { id: 'b', label: 'Vì $P(A \\mid B)$ luôn luôn nhỏ hơn $P(B \\mid A)$', explanation: 'Không đúng tổng quát; phụ thuộc vào tỷ số $P(A)/P(B)$.' },
          { id: 'c', label: 'Vì độ nhạy và dương tính giả phải cộng lại bằng 1', explanation: 'Độ nhạy tính trên nhóm bệnh, dương tính giả tính trên nhóm khỏe nên tổng không cần bằng 1.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q5',
        topicTag: 'CLO2 · Phân phối Hình học vs Poisson',
        points: 0.25,
        prompt: 'Một tổng đài nhận trung bình $4$ cuộc gọi mỗi phút theo Poisson. Kỳ vọng và phương sai số cuộc gọi trong **3 phút** bằng bao nhiêu?',
        options: [
          { id: 'a', label: '$E(X) = 12,\\; \\text{Var}(X) = 12$', explanation: 'Chính xác! Quy đổi $\\lambda_{\\text{3 phút}} = 4 \\times 3 = 12$, và Poisson luôn có $E(X) = \\text{Var}(X) = \\lambda$.' },
          { id: 'b', label: '$E(X) = 12,\\; \\text{Var}(X) = 36$', explanation: 'Chú ý: nếu nhân 1 biến $3X$ thì phương sai nhân $9$, còn cộng **3 phút độc lập** ($X_1+X_2+X_3$) thì phương sai cộng bằng $4+4+4=12$!' },
          { id: 'c', label: '$E(X) = 4,\\; \\text{Var}(X) = 4$', explanation: 'Chưa nhân khoảng thời gian lên 3 phút.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q6',
        topicTag: 'CLO2 · Tính chất phân phối Chuẩn',
        points: 0.25,
        prompt: 'Biến liên tục $X \\sim N(50, 4^2)$. Giá trị của xác suất $P(X = 50)$ là bao nhiêu?',
        options: [
          { id: 'a', label: '$0$', explanation: 'Chính xác! Mọi phân phối liên tục đều có xác suất tại một điểm chính xác bằng $0$.' },
          { id: 'b', label: '$0.5$', explanation: '$0.5$ là $P(X \\le 50)$ hoặc $P(X \\ge 50)$, không phải tại điểm $X = 50$.' },
          { id: 'c', label: '$\\frac{1}{4\\sqrt{2\\pi}}$', explanation: 'Đó là giá trị hàm mật độ $f(50)$, không phải xác suất $P(X=50)$.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q7',
        topicTag: 'CLO3 · Cỡ mẫu Bootstrap',
        points: 0.25,
        prompt: 'Từ một mẫu gốc gồm $n = 40$ quan sát, mỗi lần tái lấy mẫu Bootstrap hợp lệ cần rút như thế nào?',
        options: [
          { id: 'a', label: 'Rút đúng $40$ phần tử CÓ hoàn lại từ mẫu gốc', explanation: 'Chính xác!' },
          { id: 'b', label: 'Rút $40$ phần tử KHÔNG hoàn lại', explanation: 'Rút không hoàn lại đúng $n$ phần tử cho ra bản sao y hệt mẫu gốc.' },
          { id: 'c', label: 'Rút $20$ phần tử CÓ hoàn lại để nhanh hơn', explanation: 'Cỡ mẫu bootstrap phải đúng bằng cỡ mẫu gốc $n = 40$ để phản ánh đúng sai số chuẩn của mẫu cỡ $n$.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q8',
        topicTag: 'CLO3 · Kiểm định α = 0.01 vs 0.05',
        points: 0.25,
        prompt: 'Thống kê kiểm định $Z$ hai đuôi cho $p$-value $= 0.0234$. Phát biểu nào đúng?',
        options: [
          { id: 'a', label: 'Bác bỏ $H_0$ ở mức $\\alpha = 0.05$, nhưng CHƯA bác bỏ được ở mức $\\alpha = 0.01$', explanation: 'Chính xác! Vì $0.01 < p = 0.0234 < 0.05$.' },
          { id: 'b', label: 'Bác bỏ $H_0$ ở cả hai mức $\\alpha = 0.05$ và $\\alpha = 0.01$', explanation: 'Ở mức $\\alpha = 0.01$, $p = 0.0234 > 0.01$.' },
          { id: 'c', label: 'Không bác bỏ ở mức nào cả', explanation: 'Với $\\alpha = 0.05$, $p < \\alpha$ nên bác bỏ được $H_0$.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q9',
        topicTag: 'CLO3 · Tỷ lệ & Kiểm tra điều kiện',
        points: 0.25,
        prompt: 'Khi kiểm định một tỷ lệ $H_0: p = p_0$ bằng xấp xỉ chuẩn $Z$, công thức tính Sai số chuẩn $SE$ ở mẫu số phải dùng đại lượng nào?',
        options: [
          { id: 'a', label: 'Dùng tỷ lệ giả thuyết $p_0$: $\\sqrt{\\frac{p_0(1-p_0)}{n}}$', explanation: 'Chính xác! Trong kiểm định giả thuyết ta tính $SE$ giả sử $H_0$ đúng ($p_0$); còn Khoảng tin cậy mới dùng $\\hat{p}$.' },
          { id: 'b', label: 'Luôn dùng $\\hat{p}$ ở mọi trường hợp', explanation: 'Công thức chuẩn của Hypothesis Test sử dụng $p_0$ vì đang giả định $H_0$ đúng.' },
          { id: 'c', label: 'Chia cho $n - 1$ thay vì $n$', explanation: 'Công thức $SE$ tỷ lệ luôn chia cho $n$.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q10',
        topicTag: 'CLO3 · Sai lầm Loại II & Power',
        points: 0.25,
        prompt: 'Nếu gọi Power là lực kiểm định, mối liên hệ chính xác với xác suất sai lầm Loại II ($\\beta$) là gì?',
        options: [
          { id: 'a', label: '$\\text{Power} = 1 - \\beta$', explanation: 'Chính xác! Khả năng bác bỏ đúng một giả thuyết $H_0$ sai.' },
          { id: 'b', label: '$\\text{Power} = 1 - \\alpha$', explanation: '$1 - \\alpha$ là độ tin cậy / xác suất không mắc sai lầm Loại I.' },
          { id: 'c', label: '$\\text{Power} = \\alpha + \\beta$', explanation: 'Hai đại lượng định nghĩa trên hai trạng thái đối nghịch của thế giới thực ($H_0$ đúng vs $H_a$ đúng).' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q11',
        topicTag: 'CLO4 · Hồi quy đa biến',
        points: 0.25,
        prompt: 'Vì sao khi so sánh các mô hình hồi quy đa biến khác số lượng biến độc lập, ta ưu tiên dùng $R^2_{\\text{adj}}$ thay cho $R^2$?',
        options: [
          { id: 'a', label: '$R^2$ luôn tăng khi thêm biến rác; $R^2_{\\text{adj}}$ phạt thêm số biến dư thừa', explanation: 'Chính xác (Tuan14.pdf bài stackloss)!' },
          { id: 'b', label: '$R^2_{\\text{adj}}$ luôn nằm ngoài $[0, 1]$ nên dễ đọc hơn', explanation: '$R^2_{\\text{adj}} \\le R^2 \\le 1$ nhưng chặt hơn, có thể âm nếu mô hình quá tệ.' },
          { id: 'c', label: 'Do $R^2$ không tính được cho nhiều hơn 2 biến', explanation: '$R^2$ vẫn tính bình thường nhưng bị thiên vị lên.' },
        ],
        correctOptionId: 'a',
      },
      {
        id: 'm2-q12',
        topicTag: 'CLO4 · Logistic & Ngưỡng phân loại',
        points: 0.25,
        prompt: 'Trong mô hình Logistic $\\ln\\frac{p}{1-p} = -2 + 1.5x$, nếu chọn ngưỡng phân loại $p \\ge 0.5$ thì biên quyết định theo $x$ là giá trị nào?',
        options: [
          { id: 'a', label: '$x = \\frac{4}{3} \\approx 1.33$', explanation: 'Chính xác! $p = 0.5 \\iff \\text{logit} = 0 \\iff -2 + 1.5x = 0 \\implies x = 4/3$.' },
          { id: 'b', label: '$x = 2$', explanation: 'Tại $x = 2$, logit $= 1 > 0$ nên $p \\approx 0.731 > 0.5$.' },
          { id: 'c', label: '$x = 0$', explanation: 'Tại $x = 0$, logit $= -2 < 0$ nên $p \\approx 0.119$.' },
        ],
        correctOptionId: 'a',
      },
    ],
    writtenProblems: [
      {
        id: 'm2-w1',
        title: 'Câu 1 (Tự luận CLO2): Nhị thức & Định lý Giới hạn Trung tâm (CLT)',
        topicTag: 'CLO2 · 2.0 điểm',
        totalPoints: 2.0,
        contextMarkdownLatex:
          'Xác suất mỗi gói tin truyền bị lỗi là $p = 0.1$ độc lập nhau. Trước hết gửi thử $n_1 = 5$ gói tin; sau đó khảo sát khối lượng trung bình của lô $n_2 = 36$ gói dữ liệu từ tổng thể có $\\mu = 50$ KB, $\\sigma = 12$ KB (biết $\\Phi(1.5) = 0.9332$).',
        subparts: [
          {
            id: 'm2-w1-a',
            label: 'Ý 1.1',
            points: 1.0,
            prompt: 'Trong $n_1 = 5$ gói tin đầu, tính xác suất có ít nhất 1 gói bị lỗi.',
            solutionMarkdownLatex: [
              'Gọi $X \\sim \\text{Bin}(5, 0.1)$ là số gói lỗi. Dùng phần bù:',
              '$$P(X \\ge 1) = 1 - P(X = 0) = 1 - (0.9)^5 = 1 - 0.59049 = 0.40951$$',
            ].join('\n'),
            gradingNotes: '0.5đ viết đúng mô hình nhị thức + biến cố đối; 0.5đ kết quả chính xác ~0.4095.',
          },
          {
            id: 'm2-w1-b',
            label: 'Ý 1.2',
            points: 1.0,
            prompt: 'Theo CLT, tính xác suất khối lượng trung bình $\\bar{X}$ của $36$ gói vượt quá $53$ KB ($P(\\bar{X} > 53)$).',
            solutionMarkdownLatex: [
              'Vì $n_2 = 36 \\ge 30$, theo CLT: $\\bar{X} \\approx N\\left(50,\\; \\left(\\frac{12}{\\sqrt{36}}\\right)^2\\right) = N(50, 2^2)$.',
              '$$z = \\frac{53 - 50}{2} = 1.5 \\implies P(\\bar{X} > 53) = 1 - \\Phi(1.5) = 1 - 0.9332 = 0.0668$$',
            ].join('\n'),
            gradingNotes: '0.5đ tính đúng SE = 2; 0.5đ ra 0.0668.',
          },
        ],
      },
      {
        id: 'm2-w2',
        title: 'Câu 2 (Tự luận CLO3): Cỡ mẫu Tối thiểu & Kiểm định Z 1 mẫu (Bài Dầu thực vật UET)',
        topicTag: 'CLO3 · 3.0 điểm',
        totalPoints: 3.0,
        contextMarkdownLatex:
          'Phần A: Tìm cỡ mẫu ước lượng tỷ lệ lỗi ở độ tin cậy $95\\%$ ($z_{0.025} = 1.96$), sai số biên tối đa $ME = 0.04$ (chưa biết $p$). Phần B (`Bài 1 Tuần 11`): Đo $16$ mẫu dầu thực vật có phân phối chuẩn $\\sigma = 1.20$ thu được $\\bar{x} = 94.32$. Cho $z_{0.005} = 2.576$.',
        subparts: [
          {
            id: 'm2-w2-a',
            label: 'Ý 2.1',
            points: 1.25,
            prompt: 'Tính cỡ mẫu tối thiểu cho Phần A (giải thích bước làm tròn).',
            solutionMarkdownLatex: [
              'Chưa có ước lượng sơ bộ nên lấy $p^* = 0.5$:',
              '$$n \\ge \\left(\\frac{1.96}{0.04}\\right)^2 \\cdot 0.5(0.5) = 49^2 \\cdot 0.25 = 600.25$$',
              'Làm tròn lên số nguyên để không vượt ngưỡng $ME$: $n_{\\min} = 601$.',
            ].join('\n'),
            gradingNotes: '0.5đ chọn đúng p*=0.5; 0.5đ tính 600.25; 0.25đ làm tròn LÊN 601.',
          },
          {
            id: 'm2-w2-b',
            label: 'Ý 2.2',
            points: 1.75,
            prompt:
              'Ở Phần B, kiểm định $H_0: \\mu = 95$ vs $H_a: \\mu \\neq 95$ ở mức ý nghĩa khắt khe $\\alpha = 0.01$.',
            solutionMarkdownLatex: [
              '**B1**: $H_0: \\mu = 95$ vs $H_a: \\mu \\neq 95$.',
              '**B2**: Đã biết $\\sigma = 1.20$ và tổng thể chuẩn $\\implies$ dùng **One-sample $Z$-test**.',
              '**B3**: $SE = \\frac{1.20}{\\sqrt{16}} = 0.30 \\implies z = \\frac{94.32 - 95}{0.30} = -2.2667$.',
              '**B4**: Với $\\alpha = 0.01$ hai đuôi, $|z| = 2.267 < z_{0.005} = 2.576$ ($p \\approx 0.0234 > 0.01$). Vậy **chưa đủ bằng chứng bác bỏ $H_0$** ở mức $1\\%$.',
            ].join('\n'),
            gradingNotes: '0.5đ chọn Z-test và tính đúng z = -2.2667; 1.25đ trình bày đủ 4 bước và KHÔNG sập bẫy bác bỏ ở α=0.01.',
          },
        ],
      },
      {
        id: 'm2-w3',
        title: 'Câu 3 (Tự luận CLO1 + CLO4): Chọn biến Hồi quy & Thiết kế Thí nghiệm',
        topicTag: 'CLO1 + CLO4 · 2.0 điểm',
        totalPoints: 2.0,
        contextMarkdownLatex:
          'Từ dữ liệu công nghiệp `stackloss` (`Tuan14.pdf`): Mô hình đầy đủ (`air_flow + water_temp + acid_conc`) có $R^2_{\\text{adj}} = 0.898$. Khi loại `acid_conc` còn $R^2_{\\text{adj}} = 0.899$; loại `water_temp` còn $R^2_{\\text{adj}} = 0.677$; loại `air_flow` còn $R^2_{\\text{adj}} = 0.684$.',
        subparts: [
          {
            id: 'm2-w3-a',
            label: 'Ý 3.1',
            points: 1.0,
            prompt: 'Theo phương pháp loại trừ lùi (Backward Elimination), biến nào nên được loại bỏ ở bước đầu tiên và vì sao?',
            solutionMarkdownLatex: [
              'Nên loại bỏ **`acid_conc`** vì trong 3 phương án bớt biến, chỉ phương án loại `acid_conc` làm $R^2_{\\text{adj}}$ **tăng** từ $0.898$ lên $0.899$ (mô hình gọn hơn mà khả năng giải thích hiệu chỉnh cao hơn). Nếu loại `water_temp` hoặc `air_flow`, $R^2_{\\text{adj}}$ sụt mạnh xuống dưới $0.69$.',
            ].join('\n'),
            gradingNotes: '0.5đ chọn đúng acid_conc; 0.5đ giải thích dựa trên R²_adj.',
          },
          {
            id: 'm2-w3-b',
            label: 'Ý 3.2',
            points: 1.0,
            prompt: 'Đề xuất ngắn gọn cách thiết kế thử nghiệm dùng **Blocking** nếu phải thử 2 quy trình sản xuất trên 2 dây chuyền máy có độ ổn định khác nhau.',
            solutionMarkdownLatex: [
              'Chọn từng **Dây chuyền máy** làm một **Khối (Block)**. Trong nội bộ mỗi dây chuyền, chia ngẫu nhiên (Random Assignment) một nửa lô chạy theo Quy trình mới và nửa lô chạy theo Quy trình cũ. Nhờ vậy loại bỏ được nhiễu chênh lệch giữa hai dây chuyền máy, bảo toàn Hiệu lực Nội tại.',
            ].join('\n'),
            gradingNotes: '0.5đ xác định đúng Block = Dây chuyền; 0.5đ nêu Random Assignment quy trình trong từng Block.',
          },
        ],
      },
    ],
  },
];
