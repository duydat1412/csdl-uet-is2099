import { CourseManifest } from '../../platform/types';
import { MAT1052_EXAMS } from './exams';
import { MAT1052_MODULE_1 } from './module1-data-eda';
import { MAT1052_MODULE_2 } from './module2-probability-bayes';
import { MAT1052_MODULE_3 } from './module3-random-vars-clt';
import { MAT1052_MODULE_4 } from './module4-estimation-bootstrap';
import { MAT1052_MODULE_5 } from './module5-hypothesis-testing';
import { MAT1052_MODULE_6 } from './module6-causal-modeling';

export const MAT1052_COURSE: CourseManifest = {
  id: 'mat1052',
  code: 'UET · MAT1052',
  title: 'Xác suất Thống kê (Probability & Statistics)',
  shortTitle: 'Xác suất Thống kê',
  faculty: 'Khoa Công nghệ Thông tin · VNU-UET',
  semesterTag: '2026–2027 · HK1 (Trọn bộ 15 Tuần · Final Ready)',
  accentHex: '#0A84FF',
  status: 'active',
  catalog: {
    color: '#EBC4FC',
    icon: 'chart-no-axes-combined',
    summary: 'Từ xác suất Bayes đến mô phỏng phân phối và kiểm định giả thuyết.',
  },
  summary:
    'Hệ thống micro-step trực quan cho người học dễ mất tập trung (ADHD Focus Core): Tóm tắt dữ liệu, Tần suất tự nhiên Bayes, Mô phỏng CLT, Khoảng tin cậy & Kiểm định giả thuyết (Z, t, χ²), Suy luận Nhân quả và Đánh giá mô hình.',
  modules: [
    MAT1052_MODULE_1,
    MAT1052_MODULE_2,
    MAT1052_MODULE_3,
    MAT1052_MODULE_4,
    MAT1052_MODULE_5,
    MAT1052_MODULE_6,
  ],
  labs: [
    {
      id: 'lab-stats-descriptive',
      title: 'Khám phá Dữ liệu & Hồi quy OLS',
      subtitle: 'Kéo ngoại lai xem Mean vs Median tách rời, thử Nghịch lý Simpson & đòn bẩy OLS.',
      badge: 'CLO1 · EDA',
      engineKind: 'stats-descriptive',
    },
    {
      id: 'lab-stats-bayes',
      title: 'Cây Bayes & Lưới 1.000 người',
      subtitle: 'Trực quan hóa Tần suất Tự nhiên (TP/FP/FN/TN) và cập nhật hậu nghiệm nối tiếp.',
      badge: 'CLO2 · Bayes',
      engineKind: 'stats-bayes',
    },
    {
      id: 'lab-stats-distribution',
      title: 'Phân phối Xác suất & Lab Gieo mẫu CLT',
      subtitle: 'Tính xác suất Binomial, Poisson, Geometric, Chuẩn N(μ,σ²) và gieo 200 mẫu CLT.',
      badge: 'CLO2 · Phân phối',
      engineKind: 'stats-distribution',
    },
    {
      id: 'lab-stats-inference',
      title: 'Khoảng Tin cậy, Kiểm định Z/t, Power & χ²',
      subtitle: 'Mô phỏng 20 khoảng tin cậy, tính p-value tự luận 4 bước, α/β và bảng χ² 2×2.',
      badge: 'CLO3 · Suy diễn',
      engineKind: 'stats-inference',
    },
  ],
  exams: MAT1052_EXAMS,
  formulaSections: [
    {
      id: 'mat1052-ref-clo1',
      title: 'CLO1 · Mô tả Dữ liệu, Z-score & Hồi quy OLS',
      markdownLatex: [
        '- **Tứ phân vị & Ngoại lai Tukey**: $IQR = Q_3 - Q_1$; ngoại lai nếu $x < Q_1 - 1.5\\cdot IQR$ hoặc $x > Q_3 + 1.5\\cdot IQR$.',
        '- **Phương sai mẫu & Điểm chuẩn**: $s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2$, $z = \\frac{x - \\bar{x}}{s}$.',
        '- **Đường OLS**: $\\hat{y} = b_0 + b_1 x$ với $b_1 = r\\frac{s_y}{s_x}$, $b_0 = \\bar{y} - b_1\\bar{x}$, phần dư $e_i = y_i - \\hat{y}_i$.',
      ].join('\n'),
    },
    {
      id: 'mat1052-ref-clo2',
      title: 'CLO2 · Xác suất Bayes, Phân phối & CLT',
      markdownLatex: [
        '- **Bayes**: $P(H_j \\mid E) = \\frac{P(H_j)P(E\\mid H_j)}{\\sum_i P(H_i)P(E\\mid H_i)}$. Độc lập: $P(A \\cap B) = P(A)P(B)$.',
        '- **Biến ngẫu nhiên**: $E(aX+b)=aE(X)+b$; $\\text{Var}(X)=E(X^2)-[E(X)]^2$; nếu độc lập $\\text{Var}(X \\pm Y) = \\text{Var}(X)+\\text{Var}(Y)$.',
        '- **Nhị thức $\\text{Bin}(n,p)$**: $E=np, V=np(1-p)$. **Poisson($\\lambda$)**: $E=V=\\lambda$. **CLT**: $\\bar{X} \\approx N(\\mu, \\frac{\\sigma^2}{n})$.',
      ].join('\n'),
    },
    {
      id: 'mat1052-ref-clo3',
      title: 'CLO3 · Khoảng Tin cậy, Cỡ mẫu & Kiểm định',
      markdownLatex: [
        '- **CI Trung bình**: $\\bar{x} \\pm t_{\\alpha/2, n-1}\\frac{s}{\\sqrt{n}}$ (chưa biết $\\sigma$) hoặc dùng $z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ (biết $\\sigma$).',
        '- **Cỡ mẫu tỷ lệ**: $n \\ge \\left(\\frac{z_{\\alpha/2}}{ME}\\right)^2 p^*(1-p^*)$ (chọn $p^*=0.5$ nếu chưa biết; luôn làm tròn LÊN).',
        '- **Kiểm định**: $t = \\frac{\\bar{x}-\\mu_0}{s/\\sqrt{n}}$, Ghép cặp $t = \\frac{\\bar{d}}{s_d/\\sqrt{n}}$, Chi-square $\\chi^2 = \\sum \\frac{(O-E)^2}{E}$ với $df=(r-1)(c-1)$.',
      ].join('\n'),
    },
    {
      id: 'mat1052-ref-clo4',
      title: 'CLO4 · Nhân quả, Thiết kế Thí nghiệm & Dự đoán',
      markdownLatex: [
        '- **Nhân quả**: Phân biệt **Random Sampling** (Hiệu lực Khái quát) vs **Random Assignment** (Hiệu lực Nội tại) + **Blocking**.',
        '- **Đa biến & Quá khớp**: Chọn mô hình theo $R^2_{\\text{adj}}$; kiểm chứng tổng quát hóa bằng tập Test / $k$-fold CV.',
        '- **Hồi quy Logistic**: $\\ln\\left(\\frac{p}{1-p}\\right) = b_0 + b_1 x \\iff p = \\frac{1}{1+e^{-(b_0+b_1 x)}}$.',
      ].join('\n'),
    },
  ],
};
