import { ModuleSpec } from '../../domain/types';

export const MAT1052_MODULE_1: ModuleSpec = {
  id: 'mat1052-mod-1',
  order: 1,
  title: 'Dữ liệu, Thống kê Mô tả & Hồi quy Tuyến tính',
  sourceFile: 'Tuan01–04.pdf · CLO1 (20%)',
  description:
    'Phân loại biến chuẩn UET, đọc Boxplot nhận diện ngoại lai Tukey, chuẩn hóa Z-score, tránh Nghịch lý Simpson và lập đường hồi quy bình phương tối thiểu OLS.',
  lessons: [
    {
      id: 'mat1052-1-1',
      moduleId: 'mat1052-mod-1',
      orderLabel: 'Bài 1.1',
      title: 'Câu hỏi Thống kê & Phân loại Dữ liệu (Taxonomy)',
      subtitle: 'Tuần 01 · Phân biệt Tổng thể, Mẫu và hai trục Biến số vs Biến phân loại',
      slideRange: 'Tuan1.pdf (tr. 1–75)',
      estimatedMinutes: 10,
      steps: [
        {
          id: 'mat1052-1-1-s1',
          phaseLabel: 'Vấn đề',
          title: '5 lầm tưởng khiến câu trả lời trắc nghiệm bị mất điểm',
          narrative:
            'Trong **Tuần 01**, thầy cô UET nhấn mạnh: một bộ dữ liệu có hàng triệu dòng vẫn có thể dẫn tới kết luận sai nếu biến được đo lệch bản chất hoặc không khớp câu hỏi nghiên cứu.\n\nTrước khi bấm máy tính, ta luôn phải tách bạch **Tổng thể** (toàn bộ đối tượng quan tâm, cỡ $N$) với **Mẫu** (tập con quan sát được, cỡ $n$), đồng thời xác định đúng kiểu biến.',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Lầm tưởng "càng nhiều hàng càng mạnh" (Tuan1.pdf tr. 11)',
              body: 'Số lượng quan sát lớn **không thay thế** được thiết kế lấy mẫu tốt. Một mẫu khổng lồ nhưng thiên lệch vẫn tạo ra ước lượng sai lệch hệ thống.',
              slideSource: 'Tuan1.pdf · tr. 11',
            },
          ],
          workbench: {
            kind: 'stats-descriptive',
            title: 'Khung Khám phá Phân bố & Ngoại lai Dữ liệu',
            caption: 'Quan sát trực quan dải dữ liệu mẫu trên trục số trước khi chọn phép tóm tắt.',
            statsPreset: { mode: 'boxplot' },
          },
        },
        {
          id: 'mat1052-1-1-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Bảng phân loại biến chuẩn STAT20 / MAT1052',
          narrative:
            'Mọi biến quan sát đều rơi vào một trong 4 nhóm sau:\n\n- **Số liên tục (Numerical Continuous)**: đo được giá trị thực trong khoảng (chiều cao, thời gian, nhiệt độ).\n- **Số rời rạc (Numerical Discrete)**: đếm được các số nguyên tách biệt (số lỗi vi mạch, số lần gieo xúc xắc).\n- **Phân loại có thứ bậc (Categorical Ordinal)**: nhãn chữ có trật tự tự nhiên (mức bảo trì: Nhẹ < Trung bình < Nghiêm trọng; điểm chữ A/B/C).\n- **Phân loại định danh (Categorical Nominal)**: nhãn thuần túy không so hơn kém (mã ngành học, giới tính, nhóm máu).',
          predictionPrompt: {
            question: 'Biến "Mã bưu chính (Zip code) / Số báo danh thi" là kiểu biến nào?',
            options: [
              'Số rời rạc vì viết bằng chữ số',
              'Phân loại định danh (Nominal) vì phép cộng hai số báo danh vô nghĩa',
            ],
            revealNote:
              'Chính xác khi xem bản chất phép toán: không ai tính trung bình cộng hai số báo danh! Đây là bẫy trắc nghiệm kinh điển của **Tuần 01**.',
          },
          workbench: {
            kind: 'stats-descriptive',
            title: 'Nhận diện Biến Số & Tứ phân vị',
            statsPreset: { mode: 'boxplot' },
          },
          challenge: {
            type: 'quiz',
            prompt:
              'Một trung tâm bảo trì mã hóa thiết bị theo tình trạng còn bảo hành (`1` hoặc `0`) và mức độ hỏng (`N`: nhẹ, `T`: trung bình, `G`: nghiêm trọng). Cặp phân loại đúng là gì?',
            options: [
              {
                id: 'a',
                label: 'Cả hai đều là biến số rời rạc vì viết tắt ngắn gọn',
                explanation:
                  'Mã `1`/`0` ở đây chỉ đóng vai trò nhãn phân loại Nhị phân (Nominal/Binary), còn `N < T < G` là nhãn chữ có thứ bậc.',
              },
              {
                id: 'b',
                label: 'Bảo hành là Định danh (nhị phân); Mức độ hỏng là Thứ bậc (Ordinal)',
                explanation:
                  'Chuẩn xác theo `Tuan5_filebaitap` Bài 1! Không được áp dụng công thức trung bình cộng như biến số thuần túy lên mã `N/T/G`.',
              },
              {
                id: 'c',
                label: 'Bảo hành là Liên tục; Mức độ hỏng là Định danh',
                explanation:
                  'Giá trị chỉ có đúng hai trạng thái `0` và `1`, hoàn toàn không đo trên thang liên tục.',
              },
            ],
            correctOptionId: 'b',
          },
        },
      ],
    },
    {
      id: 'mat1052-1-2',
      moduleId: 'mat1052-mod-1',
      orderLabel: 'Bài 1.2',
      title: 'Tóm tắt Phân bố, Trung tâm, Độ phân tán & Boxplot',
      subtitle: 'Tuần 02 · Mean vs Median, Phương sai mẫu s² và Quy tắc ngoại lai 1.5 × IQR',
      slideRange: 'Tuan2.pdf (tr. 1–114)',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'mat1052-1-2-s1',
          phaseLabel: 'Khám phá',
          title: 'Vì sao Mean bị ngoại lai kéo lệch còn Median đứng vững?',
          narrative:
            'Hãy thử kéo thanh trượt **ngoại lai** ở khung bên phải! Khi xuất hiện một quan sát cực lớn, tam giác **Mean ($\\bar{x}$)** lập tức bị kéo chạy theo đuôi phải, trong khi vạch **Median ($Me$)** và hộp **$IQR = Q_3 - Q_1$** hầu như bất động.\n\n**Quy tắc vàng phòng thi**: Với dữ liệu **đối xứng**, dùng $(\\bar{x}, s)$; với dữ liệu **lệch mạnh hoặc có ngoại lai**, dùng cặp chống nhiễu $(\\text{Median}, IQR)$.',
          workbench: {
            kind: 'stats-descriptive',
            title: 'Thí nghiệm kéo Ngoại lai trên Boxplot',
            caption: 'Kéo thanh ngoại lai ở bên phải và quan sát khoảng cách giữa Mean (tam giác) và Median (vạch xanh).',
            statsPreset: { mode: 'boxplot' },
          },
        },
        {
          id: 'mat1052-1-2-s2',
          phaseLabel: 'Lý thuyết UET',
          title: 'Công thức Phương sai mẫu & Hàng rào Ngoại lai Tukey',
          narrative:
            'Với mẫu gồm $n$ quan sát $x_1, \\dots, x_n$:\n\n- **Phương sai mẫu**: $s^2 = \\frac{1}{n - 1} \\sum_{i=1}^{n} (x_i - \\bar{x})^2$ và **Độ lệch chuẩn mẫu**: $s = \\sqrt{s^2}$.\n- **Khoảng tứ phân vị**: $IQR = Q_3 - Q_1$.\n- **Hàng rào ngoại lai Tukey**: Một điểm là ngoại lai nếu nhỏ hơn $Q_1 - 1.5 \\cdot IQR$ hoặc lớn hơn $Q_3 + 1.5 \\cdot IQR$.',
          workedExamples: [
            {
              id: 'ex-1-2-boxplot',
              title: 'Ví dụ chuẩn Tự luận: Tính Q₁, Q₃, IQR & kiểm tra ngoại lai',
              problemStatement:
                'Cho dãy điểm đã sắp xếp tăng dần ($n = 8$): $10, 12, 14, 15, 16, 18, 20, 100$. Xác định $Q_1, Q_3, IQR$ và kiểm tra xem $100$ có phải ngoại lai không.',
              steps: [
                {
                  label: 'Tách dãy số thành 2 nửa',
                  markdownLatex:
                    'Chia dãy $n = 8$ làm 2 nửa đều nhau ($4$ phần tử mỗi nửa): nửa dưới $[10, 12, 14, 15]$ và nửa trên $[16, 18, 20, 100]$.',
                },
                {
                  label: 'Tính tứ phân vị Q₁, Q₃ và IQR',
                  markdownLatex:
                    '$Q_1 = \\frac{12 + 14}{2} = 13$; $Q_3 = \\frac{18 + 20}{2} = 19 \\implies IQR = Q_3 - Q_1 = 19 - 13 = 6$.',
                },
                {
                  label: 'Kiểm tra hàng rào ngoại lai Tukey',
                  markdownLatex:
                    'Hàng rào trên $= Q_3 + 1.5 \\cdot IQR = 19 + 1.5(6) = 28$. Vì $100 > 28$ nên $100$ chắc chắn là ngoại lai.',
                },
              ],
              conclusion: 'Q₁ = 13, Q₃ = 19, IQR = 6; Rào trên = 28 ⇒ 100 là ngoại lai.',
            },
          ],
          workbench: {
            kind: 'stats-descriptive',
            title: 'Thực hành tính Hàng rào Trên Tukey',
            statsPreset: { mode: 'boxplot' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Với dãy số liệu vừa nêu ($Q_1 = 13, Q_3 = 19$), hãy nhập giá trị **Hàng rào trên (Upper Fence)** dùng để phát hiện ngoại lai:',
            targetValue: 28,
            tolerance: 0.05,
            precision: 1,
            solutionLatex: '\\text{Upper Fence} = Q_3 + 1.5 \\cdot (Q_3 - Q_1) = 19 + 1.5 \\cdot 6 = 28',
            solutionSummary: 'Hàng rào trên bằng 28. Mọi giá trị lớn hơn 28 đều bị đánh dấu chấm ngoại lai trên Boxplot.',
            commonMistakeHints: [
              {
                wrongValue: 19,
                tolerance: 0.2,
                coachMessage: '19 mới là tứ phân vị trên $Q_3$. Đừng quên cộng thêm $1.5 \\times IQR = 9$ nhé!',
              },
              {
                wrongValue: 6,
                tolerance: 0.2,
                coachMessage: '6 là khoảng tứ phân vị $IQR = Q_3 - Q_1$. Hãy thay vào $Q_3 + 1.5 \\cdot IQR$.',
              },
            ],
            hints: [
              'Bước 1: Tính $IQR = Q_3 - Q_1 = 19 - 13$.',
              'Bước 2: Nhân $IQR$ với hệ số $1.5$ rồi cộng vào $Q_3$.',
            ],
          },
        },
      ],
    },
    {
      id: 'mat1052-1-3',
      moduleId: 'mat1052-mod-1',
      orderLabel: 'Bài 1.3',
      title: 'Điểm chuẩn Z-score & Nghịch lý Simpson',
      subtitle: 'Tuần 03 · Chuẩn hóa khác đơn vị đo và bẫy gộp nhóm che giấu cấu trúc ẩn',
      slideRange: 'Tuan3.pdf (tr. 1–94)',
      estimatedMinutes: 12,
      steps: [
        {
          id: 'mat1052-1-3-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Điểm chuẩn Z-score: So sánh hai thước đo khác nhau',
          narrative:
            'Muốn so sánh điểm Toán (thang 10) với điểm Tiếng Anh (thang 100), ta quy về số độ lệch chuẩn cách trung bình bằng công thức:\n\n$$z = \\frac{x - \\bar{x}}{s} \\quad \\text{hoặc} \\quad z = \\frac{x - \\mu}{\\sigma}$$\n\nQuan sát có $|z|$ càng lớn càng xa trung tâm. Giá trị $|z| > 2$ hoặc $|z| > 3$ thường được chú ý là bất thường.',
          workbench: {
            kind: 'stats-descriptive',
            title: 'Khám phá Điểm chuẩn & Độ lệch',
            statsPreset: { mode: 'boxplot' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Sinh viên đạt $84$ điểm ở lớp có $\\mu = 70, \\sigma = 8$. Tính điểm chuẩn $z$ của sinh viên này:',
            targetValue: 1.75,
            tolerance: 0.02,
            precision: 2,
            solutionLatex: 'z = \\frac{84 - 70}{8} = \\frac{14}{8} = 1.75',
            solutionSummary: 'Điểm số này cao hơn trung bình lớp đúng 1.75 lần độ lệch chuẩn.',
            commonMistakeHints: [
              {
                wrongValue: 14,
                tolerance: 0.2,
                coachMessage: '14 là độ lệch thô $(x - \\mu)$. Nhớ chia tiếp cho $\\sigma = 8$ để bỏ đơn vị!',
              },
              {
                wrongValue: -1.75,
                tolerance: 0.05,
                coachMessage: 'Chú ý dấu: điểm $84 > \\mu = 70$ nên $z$ phải mang dấu dương $(x - \\mu)/\\sigma$.',
              },
            ],
            hints: ['Áp dụng công thức $z = (x - \\mu) / \\sigma$.'],
          },
        },
        {
          id: 'mat1052-1-3-s2',
          phaseLabel: 'Gỡ bẫy',
          title: 'Nghịch lý Simpson (Simpson’s Paradox)',
          narrative:
            'Chuyển sang tab **Nghịch lý Simpson** ở khung bên phải! Khi gộp chung toàn bộ hai khoa, Nhóm B trông cao hơn Nhóm A ($75\%$ so với $42\%$). Nhưng ngay khi tách theo từng ngành (tầng Dễ vs Khó), **Nhóm A lại thắng ở CẢ HAI ngành** ($90\% > 87.5\%$ và $30\% > 25\%$)!\n\nNguyên nhân nằm ở **biến nhiễu (confounder)** phân bổ cỡ mẫu không đều giữa hai tầng.',
          predictionPrompt: {
            question: 'Khi xảy ra Nghịch lý Simpson giữa bảng gộp và bảng tách theo biến nhiễu hợp lý, ta nên tin kết luận nào?',
            options: [
              'Tin kết quả tách theo từng tầng (đã kiểm soát biến nhiễu)',
              'Tin kết quả gộp chung vì tổng số quan sát lớn hơn',
            ],
            revealNote:
              'Đáp án đúng: phải kiểm soát biến nhiễu (tách tầng) khi phân tích cơ chế thực chất, tránh gộp mù hai nhóm có độ khó hoàn toàn khác nhau.',
          },
          workbench: {
            kind: 'stats-descriptive',
            title: 'Mô phỏng Nghịch lý Simpson (Tuần 03)',
            statsPreset: { mode: 'simpson' },
          },
          challenge: {
            type: 'quiz',
            prompt: 'Điều kiện cốt lõi gây ra Nghịch lý Simpson là gì?',
            options: [
              {
                id: 'a',
                label: 'Cỡ mẫu phân bố lệch giữa các tầng kèm theo chênh lệch mức nền giữa các tầng đó',
                explanation:
                  'Chính xác! Trọng số cỡ mẫu chênh lệch làm phép trung bình có trọng số đảo ngược chiều so sánh.',
              },
              {
                id: 'b',
                label: 'Do máy tính làm tròn sai số thập phân',
                explanation:
                  'Nghịch lý Simpson là hiện tượng toán học có thật của phân tích có điều kiện, không phải lỗi làm tròn.',
              },
            ],
            correctOptionId: 'a',
          },
        },
      ],
    },
    {
      id: 'mat1052-1-4',
      moduleId: 'mat1052-mod-1',
      orderLabel: 'Bài 1.4',
      title: 'Tương quan Pearson r & Hồi quy Tuyến tính OLS',
      subtitle: 'Tuần 04 · Đọc đường khớp ŷ = b₀ + b₁x, hệ số xác định R² và phần dư e',
      slideRange: 'Tuan4.pdf (tr. 1–99)',
      estimatedMinutes: 14,
      steps: [
        {
          id: 'mat1052-1-4-s1',
          phaseLabel: 'Lý thuyết UET',
          title: 'Từ hệ số tương quan r đến đường bình phương tối thiểu',
          narrative:
            'Hệ số tương quan tuyến tính $r \\in [-1, 1]$ đo **chiều** và **độ chặt tuyến tính** của hai biến số (không có đơn vị đo).\n\nĐường hồi quy bình phương tối thiểu $\\hat{y} = b_0 + b_1 x$ tối thiểu hóa tổng bình phương phần dư $\\sum e_i^2 = \\sum (y_i - \\hat{y}_i)^2$ và được tính cực nhanh qua hai công thức thi:\n\n$$b_1 = r \\cdot \\frac{s_y}{s_x} \\qquad b_0 = \\bar{y} - b_1 \\bar{x}$$',
          callouts: [
            {
              kind: 'pitfall',
              title: 'Ba cạm bẫy kinh điển của r và Hồi quy (Tuần 04)',
              body: '1. $r \\approx 0$ chỉ có nghĩa không có quan hệ *tuyến tính*, vẫn có thể là parabol! 2. Một điểm **đòn bẩy cao (high leverage)** ở xa $\\bar{x}$ có thể kéo lệch hẳn $b_1$. 3. Không ngoại suy ra ngoài miền $x$ quan sát được.',
              slideSource: 'Tuan4.pdf',
            },
          ],
          workbench: {
            kind: 'stats-descriptive',
            title: 'Bảng Tương tác Hồi quy OLS & Điểm Đòn bẩy',
            caption: 'Bật checkbox "Thêm điểm đòn bẩy x = 9" và kéo thanh y để xem đường hồi quy và R² đổi hướng mạnh ra sao.',
            statsPreset: { mode: 'regression' },
          },
        },
        {
          id: 'mat1052-1-4-s2',
          phaseLabel: 'Thực hành',
          title: 'Tính giá trị dự đoán ŷ và phần dư e chuẩn bài thi',
          narrative:
            'Hãy nhớ đúng thứ tự dấu của phần dư để không bị mất điểm tự luận:\n\n$$e_i = y_i - \\hat{y}_i \\quad (\\text{Thực tế trừ Dự đoán})$$\n\nNếu $e_i > 0$, điểm thực tế nằm **phía trên** đường hồi quy (mô hình dự đoán thấp hơn thực tế). Hệ số xác định $R^2 = r^2$ cho biết phần trăm biến thiên của $y$ được giải thích bởi mô hình tuyến tính theo $x$.',
          workbench: {
            kind: 'stats-descriptive',
            title: 'Kiểm chứng Phần dư (nét đứt) trên Biểu đồ OLS',
            statsPreset: { mode: 'regression' },
          },
          challenge: {
            type: 'stats-numeric',
            prompt:
              'Cho mô hình $\\hat{y} = 2.2 + 0.6x$. Tại điểm quan sát thực tế $(x = 5,\\; y = 6.0)$, hãy tính **phần dư $e = y - \\hat{y}$**:',
            targetValue: 0.8,
            tolerance: 0.02,
            precision: 2,
            solutionLatex: '\\hat{y} = 2.2 + 0.6(5) = 5.2 \\implies e = 6.0 - 5.2 = 0.8',
            solutionSummary: 'Phần dư dương 0.8 nghĩa là quan sát thực tế cao hơn đường dự đoán 0.8 đơn vị.',
            commonMistakeHints: [
              {
                wrongValue: -0.8,
                tolerance: 0.05,
                coachMessage: 'Bạn đang lấy $\\hat{y} - y$ bị ngược dấu! Công thức chuẩn là Thực tế trừ Dự đoán: $e = y - \\hat{y}$.',
              },
              {
                wrongValue: 5.2,
                tolerance: 0.1,
                coachMessage: '5.2 là giá trị dự đoán $\\hat{y}$. Bước cuối cần lấy $y - \\hat{y} = 6.0 - 5.2$.',
              },
            ],
            hints: [
              'Bước 1: Thay $x = 5$ vào phương trình tìm $\\hat{y}$.',
              'Bước 2: Lấy $y_{\\text{thực tế}} - \\hat{y}$.',
            ],
          },
        },
      ],
    },
  ],
};
