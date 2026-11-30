# Thiết kế PHI1002 · Chủ nghĩa xã hội khoa học

**Ngày soạn** 30/11/2026 · **Nền tảng** STUDYHUB Beta v1.6.

Người học đọc một câu trong bộ ôn tập bằng các khối ý có màu, nhãn và ghi chú gợi nhớ. Sau khi đọc, họ nhìn danh sách từ khóa theo từng ý để tự viết lại. Hệ thống chấm những gì bài viết thực sự trình bày và chỉ ra ý thiếu, sai hoặc diễn đạt chưa rõ. Phòng thi mô phỏng cách lớp tổ chức bài thi với hai câu được bốc từ chính ngân hàng này.

## 1. Phạm vi và kiến trúc

- Dùng **Hướng 1** đã chọn trong Antigravity. Giữ khóa học trong manifest, dùng màn luyện viết chung và gọi Groq từ server. Phương án dùng các bước bài học rời nhau khó giữ một nháp xuyên suốt ba pha. Gọi Groq trực tiếp từ trình duyệt sẽ đưa thông tin xác thực vào client.
- Manifest dùng `id: 'cnxhkh'`, `code: 'UET · PHI1002'`, tên **Chủ nghĩa xã hội khoa học**. Bốn môn hiện có giữ nguyên thứ tự và hành vi. Home có một điểm vào học phần, trong đó hiện một ngân hàng gồm **6 chuyên đề, 9 bài**. Labs có **Luyện tự do** để chọn một trong chín câu hoặc bốc nhanh một câu. [Mã học phần trong khung chương trình UET](https://sae.uet.vnu.edu.vn/chuong-trinh-dao-tao-chuan-trinh-do-dai-hoc-a3.html)
- Giữ dữ liệu, bài mẫu và barem trong `src/courses/cnxhkh/`. Learn, Labs, Exams và Dashboard bật tính năng theo cấu hình manifest. Các component và logic dùng chung xử lý bài tự luận theo hợp đồng chung, không phân nhánh theo mã môn. Dùng lại bố cục hai pane, Focus Tunnel, hoàn thành bước và lịch sử của STUDYHUB.
- Giữ nguyên 9 câu từ học liệu, mỗi câu là một bài. Cấu hình thi **2/9 câu · 60 phút · 5 điểm/câu** lấy từ xác nhận của người dùng cho lớp đang học. Trang gọi đây là **đề luyện theo cấu hình lớp** và ghi rõ điểm là điểm luyện tập.

## 2. Bản đồ 9 câu và nguồn

Nguồn là [Copy of ÔN TẬP HỌC KÌ CNXHKH.docx](../../../materials/CNXHKH/Copy%20of%20%C3%94N%20T%E1%BA%ACP%20H%E1%BB%8CC%20K%C3%8C%20CNXHKH.docx). Tài liệu có các đề mục đánh số 1–9. Dùng số câu in trong tài liệu làm định vị ổn định. Giữ bản Word trong `materials/`. Mỗi câu ghi nguồn câu hỏi, bản đọc biên tập và barem tự biên soạn để kiểm tra được khi sửa nội dung.

| Chuyên đề | Câu | Những vế cần có trong bản đồ ý và barem |
| --- | --- | --- |
| `workers` · Giai cấp công nhân | `cnxhkh-q01` | Nội dung sứ mệnh lịch sử, điều kiện khách quan và nhân tố chủ quan. |
| `workers` · Giai cấp công nhân | `cnxhkh-q02` | Đặc điểm và nội dung sứ mệnh lịch sử của giai cấp công nhân Việt Nam. |
| `transition` · Thời kỳ quá độ và mô hình CNXH | `cnxhkh-q03` | Tính tất yếu, đặc điểm chung, đặc điểm và thực chất của thời kỳ quá độ ở Việt Nam. |
| `transition` · Thời kỳ quá độ và mô hình CNXH | `cnxhkh-q04` | Đặc trưng của CNXH theo lý luận và mô hình CNXH ở Việt Nam. |
| `democracy` · Dân chủ và Nhà nước pháp quyền | `cnxhkh-q05` | Bản chất dân chủ XHCN và đặc điểm Nhà nước pháp quyền XHCN ở Việt Nam. |
| `alliances` · Liên minh giai cấp, tầng lớp | `cnxhkh-q06` | Tính tất yếu của liên minh và nội dung của liên minh trong thời kỳ quá độ ở Việt Nam. |
| `ethnicity-religion` · Dân tộc và tôn giáo | `cnxhkh-q07` | Cương lĩnh dân tộc, đặc điểm dân tộc Việt Nam và chính sách dân tộc. |
| `ethnicity-religion` · Dân tộc và tôn giáo | `cnxhkh-q08` | Nguyên tắc giải quyết vấn đề tôn giáo, đặc điểm tôn giáo và chính sách ở Việt Nam. |
| `family` · Gia đình | `cnxhkh-q09` | Cơ sở xây dựng gia đình trong thời kỳ quá độ và sự biến đổi của gia đình Việt Nam. |

Mỗi câu giữ `questionId`, số câu, nhóm, đề đầy đủ và nguồn. Mỗi khối ý có `blockId`, nhãn, đoạn đọc, cụm tô sáng, ghi chú gợi nhớ, vị trí trong sơ đồ và từ khóa ngắn. Dùng bốn vai trò khi phù hợp với từng câu gồm **Khái niệm và mục tiêu**, **Bản chất và đặc điểm**, **Điều kiện và nguyên nhân**, **Liên hệ và chính sách Việt Nam**. Các tiêu chí nội dung trỏ về các `blockId` tương ứng để phản hồi dẫn đúng chỗ cần đọc lại. Dùng một thứ tự khối xuyên suốt cả ba pha.

## 3. Luồng đọc, nhớ và viết

| Pha | Nội dung học | Hành động chính |
| --- | --- | --- |
| Đọc | Đề đầy đủ, thẻ ý, các cụm tô sáng và ghi chú. Sơ đồ dùng cùng nhãn và thứ tự, có bản danh sách dùng được bằng bàn phím. | **Đã đọc, bắt đầu viết** mở pha viết. |
| Viết | Bản đọc, ghi chú và sơ đồ đầy đủ được ẩn. Giữ tên ý, từ khóa ngắn và một ô viết nhiều dòng cho cả câu. | **Xem lại 3 giây** tạm mở khối đã chọn và đếm lượt xem trong phiên luyện. **Chấm bằng Groq** gửi nháp hiện tại. **Tự chấm** luôn có sẵn. |
| Xem phản hồi | Điểm, trạng thái từng tiêu chí, dẫn chứng nếu có, phần thiếu và phần cần diễn đạt rõ hơn. Mở lại đúng khối liên quan khi người học chọn đọc lại. | **Sửa bài** giữ nháp. **Hoàn thành bài** chỉ khả dụng khi có nháp và đã nhận kết quả từ Groq hoặc xác nhận đủ điểm tự chấm. |

- Desktop giữ hai pane. Ở chiều rộng dưới `1024px`, chuyển sang tab với tên mô tả nội dung. Bấm **Đã đọc, bắt đầu viết** chuyển sang pane viết và đặt focus tại trình soạn thảo. Chuyển pane, xem lại hoặc thu gọn bằng Focus Tunnel giữ nguyên nháp. Dùng nhãn và thứ tự cùng màu, hỗ trợ sáng/tối và `prefers-reduced-motion`. Thông báo trạng thái chấm đọc được bằng trình đọc màn hình.
- Lưu nháp luyện theo ID câu trên thiết bị. Khi tải lại, khôi phục nháp và pha đang làm. Khi sửa bài, kết quả cũ được đánh dấu của bản trước và không dùng để xác nhận bản đang sửa. Hết 3 giây hoặc rời pha viết thì đóng lượt xem nhanh và đưa focus về nút đã mở.
- Learn ghi nhận đúng một lần hoàn thành cho mỗi câu qua tiến độ sẵn có. Đọc, mở gợi ý, chấm lại và Labs không cộng Study Streak. Labs dùng cùng màn luyện và cho phép chọn hoặc bốc câu trong ngân hàng. Nháp thi tách khỏi nháp luyện.

## 4. Barem luyện tập STUDYHUB

- Mỗi câu có barem `/10`, tổng đúng `1000` đơn vị nguyên. `100` đơn vị tương ứng `1.00 điểm`. Mỗi tiêu chí có ID, loại `content` hoặc `expression`, mô tả điều cần chứng minh và mức `missing`, `partial`, `met`. Tác giả ghi số điểm cho từng mức, với `missing = 0`, `0 < partial < met`. Từng vế trong đề có tiêu chí nội dung độc lập. Lập luận và diễn đạt có tiêu chí riêng. Một bài trống nhận `0` ở mọi tiêu chí.
- Mức đạt dựa vào nghĩa. Chấp nhận từ đồng nghĩa, cách trình bày khác và ví dụ hợp lý. Từ khóa chỉ hỗ trợ nhớ. Thêm thuật ngữ hoặc viết trôi chảy không bù phần nội dung sai hoặc còn thiếu. Tiêu chí diễn đạt chỉ xét lập luận, tính rõ ràng và mạch văn trong phần bài thực sự có.
- Groq trả về một mức đạt, nhận xét và đoạn dẫn chứng ngắn hoặc `null` cho từng ID tiêu chí. Server kiểm tra khớp đủ ID và phiên bản, từ chối ID trùng, thiếu, lạ hoặc enum sai. Kiểm tra dẫn chứng khác `null` là trích đoạn của bài sau chuẩn hóa Unicode và khoảng trắng. Server tra điểm theo mức đã khai báo và tính tổng. UI tự chấm dùng cùng hàm tính, hiển thị riêng nguồn **Groq** hoặc **Tự chấm**.
- Kiểm định mỗi câu bằng ít nhất ba mẫu có kỳ vọng theo tiêu chí. Mẫu đủ ý viết lại bằng cách khác phải đạt các mục nội dung tương ứng. Mẫu dùng đúng keyword nhưng đảo sai nghĩa phải hụt đúng tiêu chí. Mẫu thiếu hẳn một vế phải nhận `missing` ở vế đó. Câu 5 là mẫu chấm đầu tiên để chốt hướng trước khi triển khai toàn bộ 9 câu. Mẫu là bài kiểm định do nhóm biên soạn. Chỉ gắn nhãn barem giảng viên nếu có tài liệu được xác nhận đúng lớp.

## 5. Gọi Groq và xử lý gián đoạn

- `POST /api/grade-essay` nhận `{ questionId, rubricVersion, answer }`. Cả Vercel Function và Vite local dùng chung handler. Server tra đề và barem theo ID từ ngân hàng đã duyệt. Dùng Groq Structured Outputs strict, với `GROQ_MODEL_ID` cấu hình ở server. Model khởi điểm để kiểm định là `openai/gpt-oss-20b`. Xác minh lại khả năng Structured Outputs của model khi triển khai. [Groq Structured Outputs](https://console.groq.com/docs/structured-outputs) · [Vite trên Vercel](https://vercel.com/docs/frameworks/frontend/vite)
- `GROQ_API_KEY`, `GROQ_MODEL_ID` và `GROQ_GRADING_ENABLED` là biến server. Production bật chấm Groq sau khi có giới hạn Vercel WAF cho đúng đường dẫn. Mức khởi điểm do thiết kế đề xuất là **10 yêu cầu/60 giây/IP**. Giới hạn bài **12.000 điểm mã Unicode** và thân request **64 KiB**, thời gian chờ upstream **20 giây**. Mỗi lần bấm chỉ có một yêu cầu cho cùng bài nháp đang chấm. Khi đổi câu, thay nháp hoặc bắt đầu lượt mới, kết quả tới muộn không ghi đè trạng thái hiện tại. [Vercel WAF Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
- Trước khi gửi, UI nói rõ **Bài viết và tiêu chí chấm sẽ được gửi tới Groq**. Payload Groq gồm đề của câu đang chấm, barem và bài viết. Giữ file Word, dữ liệu nhận diện và lịch sử học tại chỗ. Client và server không log nội dung bài, khóa hoặc phản hồi thô. Kết quả chỉ dùng cho luyện tập. [Cách Groq xử lý dữ liệu](https://console.groq.com/docs/your-data)
- Khi mất mạng, thiếu cấu hình, hết hạn, bị giới hạn hoặc nhận kết quả không hợp lệ, giữ nguyên nháp, thông báo lý do đủ để hành động và hiện **Thử lại** hoặc **Tự chấm theo barem**. Ở chế độ tự chấm, người học chọn rõ mỗi tiêu chí. Từ khóa và các mục tự đối chiếu vẫn đọc được khi ứng dụng đang mở và mạng gián đoạn.

## 6. Vòng đời đề thi và lịch sử

- Chọn **Thi thử** hoặc **Luyện đề có gợi ý** trước khi bắt đầu. Cả hai dùng cùng ngân hàng và thang điểm. **Thi thử** khóa từ khóa, barem, lời giải và phản hồi chấm cho đến khi chốt bài. **Luyện đề có gợi ý** được xem từ khóa trong lúc viết và có nhãn riêng trong lịch sử. Khi đang làm, đổi chế độ hoặc bốc đề mới yêu cầu xác nhận bỏ lượt hiện tại.
- Bấm bắt đầu để bốc đều hai ID khác nhau trong chín ID, lưu cặp ID, chế độ, nháp, ID lượt và hạn tuyệt đối `startedAt + 60 phút` trên thiết bị. Cặp đề giữa hai lượt có thể trùng. Khi tải lại hoặc trở về từ tab nền, lấy lại đề và tính thời gian còn lại từ hạn đã lưu. Lượt đang làm không đặt lại đồng hồ.
- **Nộp bài** chốt bản nháp ngay. Hết giờ cũng chốt nháp hiện có và khóa ô viết, kể cả khi hết giờ lúc trang đóng. Người học chấm sau khi chốt, bằng Groq hoặc tự chấm từng câu. Câu trống nhận `0` và không gọi API. Một lượt trắng cả hai câu hiện trạng thái đã kết thúc và không ghi điểm hay cộng hoạt động.
- Quy đổi bằng công thức `(điểm_nguyên_câu_1 + điểm_nguyên_câu_2) / 200`. Giữ tổng nguyên để khi hiển thị có thể làm tròn đến hai chữ số thập phân ở cuối, với nửa đơn vị làm tròn lên. Sau khi hai câu có kết quả, **Lưu kết quả** ghi đúng một mục theo ID lượt, cùng hai ID câu, chế độ, nguồn `Groq` / `Tự chấm` / `Kết hợp`, tổng điểm và thời điểm. Nhấp lặp hoặc tải lại sau khi lưu không cộng thêm hoạt động. Dashboard giữ lịch sử cũ của bốn môn và ghi rõ lượt luyện có gợi ý.

## 7. Nghiệm thu

| Phạm vi | Bằng chứng cần có |
| --- | --- |
| Ngân hàng | Đúng 9 ID, 6 chuyên đề, đủ các vế của đề, thứ tự khối khớp giữa bản đọc, sơ đồ và keyword, rubric mỗi câu tổng 1000. |
| Màn học | Vào từ Home, đọc, chuyển sang viết, xem nhanh, đổi tab, reload, chấm và đọc lại đúng đoạn ở `390×844` và `1440×900` sáng/tối. Tiến độ thử lại giữ `0 → 1 → 1 → 1`. |
| Điểm và API | Chạy bộ mẫu đủ ý, sai nghĩa, thiếu vế bằng mock có kiểm tra hợp đồng. Kiểm định thật Groq trên bộ mẫu tiếng Việt trước khi bật production. UI giữ nháp và cho tự chấm khi `429`, mất mạng hoặc output lỗi. |
| Thi và hồi quy | Bốc không trùng ID trong lượt, giữ cặp đề/hạn qua reload, hết giờ khóa đúng bản nháp, nhấp lưu hai lần chỉ có một lần lưu. Kiểm tra cả hai chế độ, cặp `8/10` và `6/10` ra `7/10`, lịch sử cũ vẫn đọc được. |
| Phát hành | `npm run typecheck`, `npx vitest run`, `npm run build`, `git diff --check` qua. Không có tràn ngang hay lỗi JS mới ở các luồng đã thử. Release là bước riêng sau khi có lệnh phát hành. |
