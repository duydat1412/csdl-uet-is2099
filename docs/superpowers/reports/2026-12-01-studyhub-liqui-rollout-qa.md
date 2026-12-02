# STUDYHUB Liqui · QA Beta v1.8

Ngày kiểm tra 02/12/2026 trên Windows. So bản preview production của `codex/liqui-rollout` với Beta v1.7 tại `88fc474`. Các bản build dùng Node 25.9.0 và npm 11.12.1. Bản ghép Task 5 là `0244142`, gồm `f7a82b4`, và giữ một polyfill PointerEvent từ nhánh rollout. Preview phát hành trong báo cáo là Vite chạy cục bộ.

## Tích hợp và dọn giao diện cũ

- Bỏ `@nkzw/liquid-glass`, Konsta, `GlassPrimitives`, `FloatingGlassDock`, CSS `ios-frosted-*` và chunk `glass-ui`. Tên thư viện còn nằm trong changelog lịch sử Beta v1.0.
- Home và Dashboard dùng mã có sẵn ngay khi mở app. Learn, Labs và Exam tải theo route. Ca mô phỏng tải chunk Learn lỗi xác nhận người dùng còn điều hướng được. Nút về Trang chủ hoạt động cả trong Focus Mode và nút tải lại mở được màn hình khi kết nối phục hồi.
- TipTap tạo editor sau khi component mount. Ca tải lại thẳng vào Learn và Exam khôi phục editor, định dạng và bản nháp.
- Thanh chrome tĩnh dùng tầng `clear`, bộ chọn môn dùng tầng `frost`. Tab Bar giữ spring và lens ở `dispersion: 0`. Home dùng Aurora tĩnh. Dev fixture tiếp tục kiểm animation Aurora và các primitive, với guard xác nhận fixture bị loại khỏi production.

## Trình duyệt và tương tác

| Trình duyệt | Bằng chứng |
| --- | --- |
| Chrome 158.0.8127.37 | Home và Dashboard ở 320, 390, 768, 1024 và 1440 px với hai theme. Labs, Exam, popup ở màn hình thấp, điều hướng bàn phím và Sổ tay. |
| Firefox 155.0 qua Playwright | Cùng ma trận kích thước và theme, mở đủ các scene, kiểm popup sát cạnh, Escape trả focus và focus ring. |
| WebKit 26.6 qua Playwright Windows | Cùng ma trận và cấu hình giả lập iPhone 13. Kiểm lớp frost trong picker tối và fallback giảm trong suốt, với ảnh riêng từng trạng thái. |

Chromium dev đạt `fixtures` và `learn-smoke`. Bản production đạt `shell-smoke`, `dashboard-smoke`, `learn-smoke`, `prod-check` và `liqui-task5-smoke.py`. Các ca này kiểm transition hai chiều, giảm chuyển động và giảm trong suốt, độ tương phản, bố cục hẹp, điều hướng tìm kiếm và sổ tay, cùng việc giữ DOM của editor qua mốc 1024 px.

Kiểm cấu hình iPhone bằng WebKit giả lập trên Windows. Safari trên thiết bị iOS và bộ gõ Telex/VNI hệ điều hành thật còn ngoài phạm vi kiểm trực tiếp. Chrome CDP gửi sự kiện composition khi resize từ 1023 lên 1024 px. Editor giữ focus và ký tự đang nhập, chốt “Tiếng Việt” và đọc lại đúng nội dung sau tải lại.

## Dữ liệu và rollback

- Chrome tạo dữ liệu bằng UI trên Beta v1.7. Fixture gồm một bước đã hoàn thành, một lượt PHI1002 đã lưu, một nháp đề và một nháp Learn. Beta v1.8 đọc được cả hai nháp, giữ bước đã hoàn thành và ghi thêm một lượt.
- Nạp dữ liệu Beta v1.8 vào profile riêng chạy Beta v1.7. Dashboard thấy cả hai lượt và Learn mở đúng nháp. Các khóa đã kiểm gồm `studyhub_global_v2`, `studyhub_uet_is2099_v1`, `studyhub_essay_practice_v2:cnxhkh-q01` và `studyhub_essay_exam_attempt_v1:cnxhkh`. Rollback bằng bản build hoặc deployment Beta v1.7 và dùng lại dữ liệu đã lưu.
- IS2099 kiểm đề hỗn hợp. EPN1096 kiểm đề 100% tự luận ở 390 px, nhấn nộp hai lần và tải lại. Dashboard hiển thị đúng một lượt `EPN1096-DE01` với 0,25 điểm tự chấm.
- PHI1002 kiểm giữ bài khi hủy bỏ lượt, tự chấm khi API lỗi và thử lại Groq thành công qua mock. Số lần gọi và số lượt lưu được kiểm sau tải lại. Groq thật chưa dùng trong QA này. Labs giữ nguyên tổng hoạt động học.

## Hiệu năng

Chrome headless 158.0.8127.37, viewport 1440×900. Đếm file JS trình duyệt thực tải từ lần mở Home đến Dashboard, tính gzip mức 9 cho từng file. Trace Chrome ở CPU 4×, với ba vòng cold và ba vòng warm mỗi bản. Cả hai chạy cùng trình tự cuộn Dashboard, đổi sang MAT1052 và mở bộ chọn học phần. Ở Beta v1.7, đổi tab tiến độ cũng đổi học phần toàn cục theo hành vi của bản cũ. Median lấy từ p95 khoảng cách giữa các frame của từng vòng.

| Chỉ số | Beta v1.7 `88fc474` | Beta v1.8 | Thay đổi | Ngưỡng |
| --- | ---: | ---: | ---: | ---: |
| JS gzip đến Dashboard | 711,85 KiB | 516,08 KiB | −195,77 KiB | Tăng tối đa 35 KiB |
| Median p95 cold | 27,8 ms | 27,7 ms | −0,36% | Tăng tối đa 20% |
| Median p95 warm | 27,6 ms | 27,7 ms | +0,36% | Tăng tối đa 20% |
| JS transfer warm do trình duyệt báo | 2.100 B | 1.500 B | −600 B | — |

Bản dọn thư viện đầu tiên còn tăng 109,32 KiB do scene và editor tải cùng entry. Tách route giảm lượng JS. Đổi tầng vẽ của chrome giúp kéo median p95 cold và warm từ khoảng 41,7 ms xuống dưới 28 ms. Trong lần đo thử Home có Aurora động, p95 dao động và median từng lên 34,7 ms so với 27,6 ms ở bản tĩnh. Phép đo lại trên Beta v1.8 cho 27,8 ms khi ép animation và 27,7 ms ở mặc định tĩnh. Bản tĩnh giữ gradient và giảm chi phí của animation chạy liên tục.

Vite vẫn cảnh báo chunk curriculum vượt 500 kB trước gzip. Ngân sách đo theo tổng JS gzip mà trình duyệt thực tải vẫn đạt.

## Gate và bằng chứng

- `npm run typecheck`, `npx vitest run` (**172/172**, 26 file), `npm run build` và `git diff --check` đều đạt.
- Thư mục bàn giao `liqui-task6-qa` chứa `beta-1.8-performance.json`, trace Chrome nén, log smoke, ảnh hai theme, `qa-storage.json`, `qa-ime.json` và script chạy lại.
- `APP_VERSION`, title và changelog cùng là Beta v1.8. Phát hành ra môi trường triển khai dùng quy trình release riêng.

## Dọn tệp tạm

Đã tắt các preview/dev server ở cổng 5197, 5617 và 5618. Sau khi lưu báo cáo, script, trace và ảnh cần giữ, đã kiểm đường dẫn tuyệt đối và xóa các artifact sau.

| Tệp hoặc thư mục | Đường dẫn | Byte |
| --- | --- | ---: |
| Baseline dependencies | `%TEMP%/studyhub-liqui-release-baseline-88fc474/source/node_modules` | 183.086.606 |
| Baseline build | `%TEMP%/studyhub-liqui-release-baseline-88fc474/source/dist` | 3.742.271 |
| Baseline TypeScript cache | `%TEMP%/studyhub-liqui-release-baseline-88fc474/source/tsconfig.tsbuildinfo` | 6.991 |
| Scratch Task 6 | `D:/Projects/STUDYHUB-liqui-rollout/.superpowers/sdd/2026-12-01-studyhub-liqui-rollout-plan` | 75.403 |
| Ảnh chẩn đoán WebKit | `webkit-debug.png, webkit-probe-False.png, webkit-probe-True.png` | 638.061 |

Tổng dung lượng file được dọn là **187.549.332 byte (178,86 MiB)**. Source và archive của baseline, cache dùng chung, dữ liệu học, handoff AGY và toàn bộ bằng chứng được tham chiếu vẫn được lưu.
