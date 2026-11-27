# Báo cáo fix bug VLĐC2 · EPN1096

**Ngày kiểm tra ban đầu** 27/11/2026 · **Bản kiểm tra** working tree Beta v1.6 trên commit `4dbf4ac`.

**Cập nhật ngày 28/11/2026.** AGY đã sửa cả 9 mục. Typecheck, build và 117/117 test qua sau khi sửa. Codex chạy lại Chromium ở 390×844 và xác nhận đề vẫn rộng 260 px khi mở lời giải, ô điện áp nhận `−4 V` khi gõ, mỗi lần làm chỉ lưu một lượt và có thể bắt đầu lượt mới. Codex cũng kiểm tra barem câu 1a, tần số RLC, các ca biên Young và sóng EM, hai dòng giả định Quang học và nút mở Sổ tay bằng bàn phím.

AGY đã triển khai Tasks 1–10, gồm 6 chặng, 24 bài, 4 lab, Sổ tay và 2 đề tự luận. Báo cáo cuối của AGY ghi nhận hai lỗi trong bảng **Đổi đơn vị & Chọn công thức** đã được sửa. Codex kiểm tra lại trên Chromium và xác nhận ký hiệu `μ` hiển thị bằng KaTeX, công thức bán kính Lorentz còn nguyên, cả hai bảng giữ đủ ba cột ở từng hàng. [Thay đổi trong `references.ts`](../../../src/courses/epn1096-physics2/references.ts#L47)

## Lỗi đã tái hiện trong lần kiểm tra ban đầu

### 1. P1 · Đề bài bị ép còn 9 px khi mở lời giải trên điện thoại

- **Tái hiện.** Ở `390×844`, vào `EPN1096-DE01`, Câu 1a và bấm **Xem lời giải LaTeX**. Khối đề thu từ 260 px còn khoảng 9 px. Chữ dồn thành một cột rất hẹp dù trang không cuộn ngang.
- **Sửa và nghiệm thu.** Trên màn hẹp, đề dùng trọn hàng và nhóm nút xuống hàng, có thể tự ngắt dòng. Ở `390×844`, đo chiều rộng khối đề qua cả hai trạng thái đóng và mở, xác nhận không có tràn ngang trong chính hàng đó. Kiểm tra lại bố cục desktop và một đề tự luận INT2210 vì hai môn dùng chung trang. [Bố cục đề và nhóm nút](../../../src/platform/pages/ExamArenaPage.tsx#L403)

### 2. P1 · Nhập điện áp âm bằng bàn phím bị mất dấu

- **Tái hiện.** Mở **Mạch điện DC/AC & Quá độ** ở mô hình hai vòng mặc định. Chọn hết giá trị `2` của `E_phải (V)` và gõ lần lượt `-` rồi `4`. Ô hiển thị `04`, solver nhận `+4 V`. Xóa hết bằng Backspace làm ô bật về `0`. Điền cả chuỗi `-4` một lần cho kết quả đúng, dễ bỏ sót lỗi nếu test chỉ dùng `fill()`.
- **Sửa và nghiệm thu.** Giữ trạng thái đang gõ cho ô số và chỉ đưa giá trị hợp lệ vào solver. Dùng chuỗi phím thật để kiểm tra `-4`, `0`, số thập phân và thao tác xóa. Với bộ điện trở mặc định và `E_phải = −4 V`, xác nhận `I₁ = 1.625 A`, `I₂ = −0.125 A`. Rà soát các trường có dấu khác trong bốn workbench dùng mẫu chuyển đổi tương tự. [Xử lý `E_phải`](../../../src/components/workbench/PhysicsCircuitsWorkbench.tsx#L190)

### 3. P2 · Hai trạng thái RLC cho kết quả khác nhau với cùng tần số hiển thị

- **Tái hiện.** Mở **RLC nối tiếp** với preset cộng hưởng, đặt `R = 0 Ω`. Ô tần số hiện `15.9155 Hz` và lab báo kỳ dị. Điền `15.91550` để ô phát sinh thay đổi. Giao diện vẫn hiện `15.9155 Hz`, nhưng dòng điện chuyển thành `2796701.322 A`. Ô số làm tròn giá trị hiển thị, trong khi preset ban đầu giữ tần số chính xác `100/(2π) Hz`.
- **Sửa và nghiệm thu.** Hiển thị đủ thông tin để phân biệt preset cộng hưởng chính xác và tần số thập phân tự nhập. Cả hai trạng thái cần cho người học biết đang tính với giá trị nào. Giữ hành vi báo kỳ dị cho cộng hưởng lý tưởng `R = 0`. [Trường tần số RLC](../../../src/components/workbench/PhysicsCircuitsWorkbench.tsx#L404)

### 4. P2 · Khe Young vẫn tính tọa độ cho bậc vân không tồn tại

- **Tái hiện.** Trong lab **Khe Young**, giữ `λ = 600 nm`, `d = 0.5 mm`, `L = 2 m` và nhập `m = 1000`. UI trả `2400.0000 mm` dù `|mλ/d| = 1.2`, ngoài miền của `sin θ` trong mô hình đang dùng.
- **Sửa và nghiệm thu.** Xử lý riêng bậc không tồn tại, giới hạn tia song song với màn và trường hợp vân tồn tại nhưng vượt miền gần đúng góc nhỏ. Kiểm tra `m = 2` vẫn cho `4.8000 mm` và `m = 1000` không hiển thị tọa độ. Sửa lời giải DE02 để kiểm tra điều kiện góc nhỏ của bậc đang xét qua `|mλ/d| ≪ 1` hoặc `|y_m| ≪ L`. [Solver Young](../../../src/domain/physics/optics.ts#L75) · [Lời giải DE02](../../../src/courses/epn1096-physics2/exams.ts#L339)

### 5. P2 · Điểm ghi trong barem không chọn được khi tự chấm

- **Tái hiện.** Ở `EPN1096-DE01`, Câu 1a, mở lời giải. Barem ghi hai tiêu chí `+0.125đ`. Nút tự chấm chỉ cho `0` hoặc `0.25đ`. Câu 3a cũng mô tả nhiều mức điểm trong cùng một ý.
- **Sửa và nghiệm thu.** Đồng bộ điểm người học chọn được với barem. Giữ quy ước bội `0.25đ` trong spec bằng cách tách các tiêu chí thành mức điểm hỗ trợ được, hoặc ghi rõ khi một ý chỉ có một mức điểm và các điều kiện phải đạt cùng lúc. Rà cả hai đề, mỗi đề vẫn đủ `10đ` và không có phần trắc nghiệm. [Barem Câu 1a](../../../src/courses/epn1096-physics2/exams.ts#L25) · [Nút tự chấm](../../../src/platform/pages/ExamArenaPage.tsx#L431)

### 6. P2 · Một lần làm đề có thể lưu thành hai lượt thi

- **Tái hiện.** Trong một hồ sơ trình duyệt mới, tự chấm Câu 1a, bấm **Nộp bài & Lưu kết quả**, rồi bấm tiếp **Đã lưu điểm vào Dashboard**. `examAttempts` lưu hai bản ghi cho cùng lần làm đề.
- **Sửa và nghiệm thu.** Ngăn ghi lặp cho lần làm hiện tại và giữ khả năng bắt đầu một lượt làm mới. Kiểm tra nhấp liên tiếp và bấm lại sau khi hiện thông báo thành công. Dashboard chỉ có một lượt đã lưu và hoạt động ngày chỉ tăng một lần. Kiểm tra đề chỉ tự luận và đề hỗn hợp vì dùng chung hàm lưu. [Hàm lưu lượt thi](../../../src/platform/pages/ExamArenaPage.tsx#L113) · [Nút lưu](../../../src/platform/pages/ExamArenaPage.tsx#L510)

### 7. P2 · Sóng phẳng EM hiển thị cường độ `Infinity W/m²`

- **Tái hiện.** Trong **Từ trường, Cảm ứng & Sóng EM → Sóng phẳng EM**, nhập `1e200` vào **Biên độ E₀ (V/m)**. Đầu vào hữu hạn nhưng phép tính cường độ tràn miền biểu diễn của `number`. Giao diện vẫn hiện kết quả thành công với `Infinity W/m²`.
- **Sửa và nghiệm thu.** Kiểm tra kết quả trước khi trả về thành công và báo rõ giới hạn số cho đầu vào này. Thêm ca kiểm thử `1e200` và giữ kết quả hữu hạn ở preset thông thường. [Solver sóng phẳng](../../../src/domain/physics/electromagnetism.ts#L125)

### 8. P3 · Các giả định trong lab Quang học hiển thị mã LaTeX thô

- **Tái hiện.** Mở lần lượt **Khe Young** và **Một khe**, rồi đọc dòng giả định dưới bộ nhập. Cả hai dòng đều hiện ký tự `$` và lệnh LaTeX.
- **Sửa và nghiệm thu.** Render hai dòng bằng `RichText` hoặc `MathFormula`. Kiểm tra ký hiệu trong cả hai tab ở desktop và mobile, kể cả chuỗi `$` thô vì chỉ đếm `.katex-error` sẽ bỏ qua ca này. [Giả định Khe Young](../../../src/components/workbench/PhysicsOpticsWorkbench.tsx#L230) · [Giả định Một khe](../../../src/components/workbench/PhysicsOpticsWorkbench.tsx#L360)

### 9. P3 · Nút mở Sổ tay mất tên truy cập trên điện thoại

- **Tái hiện.** Ở `390×844`, cây trợ năng của nút mở Sổ tay chỉ hiện `button` và biểu tượng. Tên **Sổ tay Ký hiệu** xuất hiện ở viewport desktop vì nhãn chữ dùng `hidden sm:inline`.
- **Sửa và nghiệm thu.** Gắn tên truy cập cho nút ở mọi viewport. Kiểm tra nút được tìm theo vai trò `button` và tên **Sổ tay Ký hiệu** ở `390×844`, rồi mở được drawer bằng bàn phím. [Nút Sổ tay](../../../src/components/layout/TopStudyBar.tsx#L425)

## Kiểm định độc lập trước khi sửa

| Phạm vi | Kết quả trên bản đang review |
| --- | --- |
| `npm run typecheck`, `npx vitest run`, `npm run build` | Đều thành công. Vitest đạt 114/114 test trong 17 file. Vite cảnh báo hai chunk vượt 500 kB sau minify. |
| Chromium 1440×900 sáng/tối và 390×844 | Kiểm tra bốn lab, Sổ tay, bài 1.1 và luồng tự chấm DE01. Lưu lần đầu cho `TL: 0.25/10đ` trong Dashboard. |
| 24 màn Bàn thực hành ở 390×844 | Cả 24 mở được và hiện nút kiểm tra đáp số, không ghi nhận lỗi JS, `.katex-error` hoặc cuộn ngang cấp trang. Ở bài 1.1, đáp số `17.97` không tăng hoạt động, `17.9751` tăng một lần duy nhất qua nộp lại và tải lại. |

AGY ghi nhận không mở trực tiếp được các bản scan bài tập trong lượt triển khai và đối chiếu qua bảng nguồn của spec. Lượt QA này tập trung vào mã, luồng UI và các ca tái hiện trên. Việc đối chiếu từng lời giải với bản scan còn mở. [Bảng nguồn trong spec](../specs/2026-11-26-epn1096-physics2-design.md#L15)
