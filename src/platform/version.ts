export const APP_VERSION = 'Beta v1.8.1';
export const APP_CODENAME = 'Liqui';
export const APP_RELEASE_DATE = '2026-12-02';
export const APP_REPOSITORY_URL = 'https://github.com/duydat1412/csdl-uet-is2099';

export interface ChangelogEntry {
  version: string;
  date: string;
  tag: 'beta' | 'major' | 'init';
  headline: string;
  highlights: string[];
}

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: APP_VERSION,
    date: APP_RELEASE_DATE,
    tag: 'beta',
    headline: 'Trang chủ mới cho toàn bộ STUDYHUB',
    highlights: [
      'Khám phá 5 học phần và cách học ngay trên trang chủ, với chuyển động thích ứng theo thiết bị và tùy chọn Giảm chuyển động.',
      'Nhận diện từng học phần qua màu bìa, mã môn và biểu tượng riêng. Danh mục có bảng màu sáng và tối.',
      'Header trang chủ hòa vào nền. Bộ chọn môn xuất hiện ở trang Học tập.',
    ],
  },
  {
    version: 'Beta v1.8',
    date: '2026-12-02',
    tag: 'beta',
    headline: 'Giao diện Liqui cho toàn bộ không gian học tập',
    highlights: [
      'Dùng chung điều hướng, bộ chọn học phần và tìm kiếm trên Trang chủ, Tiến độ, Học tập, Phòng Lab và Luyện đề.',
      'Xem tiến độ của các học phần ngay trong Dashboard. Dùng bàn phím để chuyển tab, mở Sổ tay và định dạng bài viết.',
      'Giữ bản nháp khi hủy đổi đề hoặc bỏ lượt. Tải Học tập, Phòng Lab và Luyện đề khi mở từng khu vực.',
    ],
  },
  {
    version: 'Beta v1.7.1',
    date: '2026-12-01',
    tag: 'beta',
    headline: 'Logo và favicon mới cho STUDYHUB',
    highlights: [
      'Logo STUDYHUB dùng hình cuốn sách mở bằng kính xanh tím trên trang chủ và thanh điều hướng.',
      'Favicon và thanh điều hướng ở kích thước nhỏ dùng biểu tượng cuốn sách.',
    ],
  },
  {
    version: 'Beta v1.7',
    date: '2026-12-01',
    tag: 'beta',
    headline: 'Nâng cấp PHI1002 (CNXHKH): Đọc kép Bản gốc LaTeX / Nhớ ảnh & Trình soạn thảo Viết–Chấm từng phần',
    highlights: [
      'Bổ sung 2 chế độ đọc linh hoạt cho cả 9 câu CNXHKH: Bản gốc đầy đủ (định dạng Markdown + LaTeX sắc nét) và Tóm tắt nhớ ảnh (highlight từ khóa + ghi chú Mnemonic).',
      'Thay thế khung viết tách rời bằng nút Đã đọc xong · Mở box viết ngay dưới từng phần nhỏ: thu gọn đoạn vừa đọc thành từ khóa neo và mở trình soạn thảo phong phú TipTap v3 (font chữ, cỡ chữ, căn lề, danh sách) để giảm quá tải nhận thức ADHD.',
      'Phân rã barem 1000 đơn vị về từng khối ý riêng lẻ (gồm cả ý nội dung và diễn đạt) để chấm Groq hoặc tự chấm ngay tại từng phần nhỏ, cộng dồn điểm toàn câu trước khi hoàn thành bài.',
      'Đồng bộ trình soạn thảo Rich Text (TipTap v3) sang cả Phòng Luyện đề tự luận 2/9 (60 phút) cùng API Groq Structured Outputs.',
    ],
  },
  {
    version: 'Beta v1.6',
    date: '2026-11-28',
    tag: 'beta',
    headline: 'Ra mắt EPN1096 · Vật lí đại cương 2',
    highlights: [
      'Học theo 6 chặng với 24 bài từ Điện tĩnh, Mạch điện và Từ trường đến Sóng điện từ, Quang học và Vật lí hiện đại.',
      'Thực hành với 4 lab tương tác và tra Sổ tay công thức, đổi đơn vị và điều kiện áp dụng.',
      'Luyện 2 đề tự luận 90 phút, tự chấm theo từng ý và lưu kết quả vào Dashboard.',
      'Cải thiện bố cục đề thi trên điện thoại, sửa lỗi nhập số âm và ngăn lưu trùng lượt thi.',
    ],
  },
  {
    version: 'Beta v1.5',
    date: '2026-11-26',
    tag: 'beta',
    headline: 'Kích hoạt Toàn bộ Học phần UET · INT2210 / CS1058 (Cấu trúc Dữ liệu & Giải thuật)',
    highlights: [
      'Phát hành trọn bộ 7 Chặng · 24 Bài giảng micro-step (từ Phân tích Thuật toán, Union-Find, Stack/Queue, Sắp xếp & Heap đến BST/AVL/LLRB, Bảng băm và Đồ thị BFS/Tô-pô/MST/Dijkstra) kèm Predict-Then-Reveal.',
      'Tích hợp 4 Bàn thực hành & Phòng Lab DSA tương tác: Stack/Queue/Độ phức tạp & Union-Find, Sắp xếp ổn định & Binary Max-Heap, Cây (BST/AVL/LLRB) & Bảng băm, Đồ thị đa thuật toán & nhiên liệu lượt về.',
      'Bổ sung Bảng tra Big-O & Chọn Cấu trúc dữ liệu UET ngay trong Sổ tay Ký hiệu theo manifest từng môn học.',
      'Ra mắt 2 Đề thi thử Cuối kỳ 100% Tự luận chuẩn UET (INT2210-DE01 95 phút & INT2210-DE02 90 phút) với barem chấm chi tiết từng 0.25 điểm.',
    ],
  },
  {
    version: 'Beta v1.4',
    date: '2026-11-25',
    tag: 'beta',
    headline: 'Khởi chạy Toàn bộ Học phần UET · MAT1052 (Xác suất Thống kê) & Lõi Tập trung ADHD',
    highlights: [
      'Kích hoạt trọn vẹn lộ trình 6 Chặng · 27 Bài giảng micro-step (Tuần 01–15 + File bài tập UET) tối ưu hóa cho đề thi Cuối kỳ Trắc nghiệm + Tự luận theo tỷ trọng CLO 20-20-40-20.',
      'Bổ sung 3 bộ máy toán thống kê thuần TypeScript và 4 Bàn thực hành Trực quan (Boxplot/OLS/Simpson, Cây Bayes & Lưới 1.000 người, Phân phối & Lab gieo 200 mẫu CLT, Khoảng Tin cậy · Kiểm định Z/t · Power · χ²).',
      'Nâng cấp lõi ADHD Focus Core dùng chung toàn Hub: Focus Tunnel Mode (Alt+F ẩn dock nổi & thu gọn bước đã xong), Đồng hồ Sprint 15:00, thẻ Dự đoán Trước Khi Xem (Predict-Then-Reveal), Gợi ý Sửa bẫy Dịu nhẹ (--coach-*) và Bảng tra Z / Student-t tích hợp ngay trong Sổ tay Công thức.',
      'Ra mắt 2 Đề thi thử Cuối kỳ MAT1052 90 phút kèm barem tự luận từng 0.25 điểm.',
    ],
  },
  {
    version: 'Beta v1.3',
    date: '2026-11-18',
    tag: 'beta',
    headline: 'Thiết kế Trang chủ Editorial Tối giản & Điều hướng Chìm Nền',
    highlights: [
      'Đồng bộ thanh đầu trang Home theo phong cách phẳng chìm vào nền trang (background-blended): liên kết chữ thuần túy, biểu tượng tìm kiếm/giao diện tối giản và dải thông báo phiên bản tinh gọn.',
      'Lược bỏ toàn bộ hộp thẻ phụ, huy hiệu màu và nút bấm trùng lặp gây rối mắt trên trang chủ; tập trung giới thiệu mạch lạc triết lý học thuật, khung xem trước công thức LaTeX và danh mục học phần.',
    ],
  },
  {
    version: 'Beta v1.2',
    date: '2026-11-18',
    tag: 'beta',
    headline: 'Thiết kế lại Chân trang (Footer) Tràn Viền Đa Cột Chuẩn Editorial',
    highlights: [
      'Loại bỏ khung thẻ bo góc ở cuối trang Home, chuyển sang chân trang tràn toàn chiều ngang (full-bleed) nối liền mạch xuống đáy trang.',
      'Bố cục 3 tầng tinh gọn: hàng tiện ích trên cùng (Ngôn ngữ & Ký hiệu · Liên kết nhanh · Bộ chọn Giao diện dạng pill), đường kẻ mảnh phân tách và lưới 5 cột danh mục liên kết dọc.',
      'Quy hoạch rõ các cột Không gian học tập, Kệ môn học, Phòng Lab tương tác, Phím tắt & Tra cứu và Phiên bản & Dự án (Change Logs, GitHub, MIT License).',
    ],
  },
  {
    version: 'Beta v1.1',
    date: '2026-11-18',
    tag: 'beta',
    headline: 'Tinh gọn Trang chủ Home & Mở Điều hướng Phân khu Khi Tham gia Học',
    highlights: [
      'Loại bỏ hoàn toàn thanh điều hướng phân khu ở đầu trang Home để giữ bố cục biên tập thoáng đãng, tập trung vào lời mời Tham gia học và Kệ môn học.',
      'Chuyển các lối tắt đi thẳng tới Dashboard, Phòng Lab, Luyện đề (Beta) và Change Logs thành dải Shortcut chìm tinh tế ở cuối trang Home.',
      'Thanh điều hướng Không gian Học tập (Dashboard, Học tập, Phòng Lab, Luyện đề) xuất hiện rõ ràng trên một hàng gọn gàng ngay khi người học nhấn Tham gia học.',
    ],
  },
  {
    version: 'Beta v1.0',
    date: '2026-11-18',
    tag: 'beta',
    headline:
      'Kiến trúc Đa Môn Học, Hệ giao diện iOS Translucent Glass & Trọn bộ Ôn thi Cuối kỳ IS2099',
    highlights: [
      'Nâng cấp toàn diện thành nền tảng STUDYHUB đa môn (Platform Core + Course Manifests) kèm bộ khung mẫu _course-template để nhân bản thêm môn học mới chỉ trong một thư mục.',
      'Áp dụng ngôn ngữ iOS Translucent / Liquid Glass hai tầng (Konsta UI v5 + @nkzw/liquid-glass + kính mờ đọc công thức KaTeX sắc nét) cùng chuyển cảnh lò xo và thành phần tương tác động (motion) lấy cảm hứng từ antigravity.google.',
      'Phân tách rõ 5 không gian: Home (Hero động, Triết lý giảng dạy, Kệ môn học, Shortcuts, Change Logs, Credits, License), Dashboard (Study Streak, Lịch nhiệt 56 ngày, Độ vững kỹ năng), Học tập, Phòng Lab tự do và Phòng Luyện đề Cuối kỳ (Exam Arena · Beta).',
      'Đào sâu toàn bộ lộ trình CSDL UET.IS2099: bổ sung Khung Bài giải mẫu tự luận từng bước ở mỗi bài trọng tâm, thêm trọn vẹn C4_1.pdf (Phụ thuộc hàm, Bao đóng X+, Tìm khóa, Phân rã 1NF→BCNF) và chuyên đề SQL thực chiến (JOIN, HAVING, NOT EXISTS).',
    ],
  },
  {
    version: 'v0.1.0-alpha',
    date: '2026-11-17',
    tag: 'init',
    headline: 'Phiên bản Khởi tạo Không gian Học tập Tương tác CSDL (C1 → C3_2)',
    highlights: [
      'Hoàn thiện 3 bộ máy thực hành client-side: Mô phỏng Dị thường bảng phẳng & Ràng buộc toàn vẹn, Sơ đồ vector SVG ER/EER và Sân chơi Đại số Quan hệ kèm giải phẫu Phép chia 4 bước.',
      'Thiết lập hệ font tiếng Việt Be Vietnam Pro + JetBrains Mono cùng công thức KaTeX tùy chỉnh ký hiệu nối ngoài và gom nhóm chuẩn bài giảng UET.',
    ],
  },
];
