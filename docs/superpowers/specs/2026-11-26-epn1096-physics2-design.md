# Thiết kế EPN1096 · Vật lí đại cương 2

- **Ngày soạn** 2026-11-26.
- **Bản phát hành dự kiến** STUDYHUB Beta v1.6.
- **Phạm vi** 6 chặng, 24 bài, 4 phòng lab, 2 đề luyện 100% tự luận. Mỗi bài có tối thiểu 3 micro-step với vai trò khác nhau và một ví dụ có lời giải.

## Mục tiêu và phạm vi

Người học luyện cách dựng mô hình, chọn định luật, xử lý dấu và đơn vị, giải từng bước rồi tự kiểm tra kết quả. Workbench giúp thay đổi dữ kiện, dự đoán chiều hoặc xu hướng và so sánh với mô hình tính. Exam Arena cho phép viết bài và tự chấm theo từng ý có lời giải.

Cân nhắc ba phương án. Phiếu công thức đơn thuần ít việc nhưng không giúp quan sát ảnh hưởng của dữ kiện. Bộ giải tự do cần phân tích đề tiếng Việt, hình vẽ và biểu thức tổng quát, khiến việc kiểm chứng đáp án vượt phạm vi bản này. Chọn **solver theo dạng bài có dữ kiện cấu trúc** và bốn workbench. Các phần tự luận về lập luận, chứng minh, chiều và sơ đồ được đối chiếu bằng lời giải và barem của từng ý.

## Nguồn và quy tắc sử dụng

Học liệu local tại `materials/Vật lí đại cương 2/` có 12 PDF slide và 10 PDF bài tập scan. Tiêu đề slide xác nhận Ch. 1–17, kể cả hai chương lượng tử trong file tuần 14. Slide tuần 1 có dòng bìa “Vật lý đại cương 1” nhưng đề mục Ch. 1–2 đúng cụm điện trường/Gauss. Dùng chương và nội dung để nhận diện nguồn.

| Chương | Slide theo tuần | Bài tập trong `File bài tập/` |
| --- | --- | --- |
| 1–2 | Tuần 01 | `BaiTapTuan1.pdf` |
| 3–4 | Tuần 02, hai file | `BaiTapTuan2.pdf` |
| 5–6 | Tuần 03 | `BaiTapTuan3.pdf` |
| 7–8 | Tuần 05, hai file | `BaiTapTuan5.pdf` |
| 9–10 | Tuần 06 | `FileBaiTapTuan6.pdf` |
| 11 | Tuần 08 | `FileBaiTapTuan8.pdf` |
| 12 | Tuần 09 | `Tuan9.pdf` |
| 13–14 | Tuần 11 | `Tuan11.pdf` |
| 15 | Tuần 12 | `Tuan12.pdf` |
| 16–17 | Tuần 14 | `Tuan14.pdf` |

Đã đối chiếu trang mở đầu slide và mẫu trang đầu của các bản scan. Khi chọn bài cụ thể, ghi đúng tên file, trang PDF và mã bài in. Render trang chứa sơ đồ hoặc dữ kiện và kiểm tra cả trang tiếp theo nếu đề bị ngắt. Ví dụ nguồn đã nhìn thấy gồm `BaiTapTuan1.pdf` tr. 1, bài in `21.25` về proton trong điện trường, `FileBaiTapTuan8.pdf` tr. 1, bài in `31.20` về RLC, và `Tuan14.pdf` tr. 1, bài in `38.10` về hiệu ứng quang điện. Dùng cấu trúc bài làm tham chiếu, ghi rõ khi thay số. Hai đề luyện là thiết kế của STUDYHUB dựa trên học liệu hiện có. Chưa có căn cứ trong bộ file này để gắn nhãn đề thi chính thức hoặc khẳng định thời lượng thi thật.

## Lộ trình 6 chặng

Mỗi bài có **Khám phá hoặc Vấn đề → Lý thuyết UET → Thực hành**. Bước mở đầu đặt một câu hỏi quan sát hoặc dự đoán. Bước giữa có ví dụ đi qua mô hình, định luật, đơn vị và kiểm tra kết quả. Bước cuối dùng dữ kiện mới và phản hồi theo lỗi. Bài định lượng nêu đơn vị nhập và độ chính xác ngay trong câu hỏi. Mỗi chặng có ít nhất một bài dùng Predict-Then-Reveal trên cùng step với panel và preset khi cần mở mô phỏng sau dự đoán. Với bước chỉ đọc, placeholder trung tính đã có trong nền tảng.

| Chặng | Bài | Chủ điểm và bài thực hành |
| --- | --- | --- |
| 1 · Điện tĩnh, Ch. 1–4 | 1.1–1.4 | 1.1 Coulomb và chồng chất vectơ. 1.2 Điện thông và Gauss với đối xứng. 1.3 Điện thế, công và dấu điện tích. 1.4 Tụ điện, điện môi và khác biệt giữ $Q$ hoặc giữ $V$. |
| 2 · Mạch một chiều, Ch. 5–6 | 2.1–2.4 | 2.1 Dòng, mật độ dòng và điện trở suất. 2.2 Nguồn có nội trở và công suất. 2.3 Kirchhoff hai vòng, quy ước dòng nhánh chung. 2.4 Nạp/xả RC và hằng số thời gian. |
| 3 · Từ trường và cảm ứng, Ch. 7–10 | 3.1–3.4 | 3.1 Lorentz và bán kính quỹ đạo, kiểm tra chiều theo dấu $q$. 3.2 Từ trường dòng điện, Biot–Savart và Ampère đúng đối xứng. 3.3 Faraday–Lenz và dấu của từ thông. 3.4 Tự cảm, năng lượng trong cuộn cảm và quá độ RL. |
| 4 · AC và sóng điện từ, Ch. 11–12 | 4.1–4.4 | 4.1 Pha, RMS và tổng trở RLC nối tiếp. 4.2 Công suất, cộng hưởng và máy biến áp lý tưởng. 4.3 Sóng phẳng trong chân không, hướng truyền và quan hệ $E_0 = cB_0$. 4.4 Mật độ năng lượng, Poynting, cường độ trung bình và áp suất bức xạ. |
| 5 · Quang học, Ch. 13–15 | 5.1–5.4 | 5.1 Snell, phản xạ toàn phần, phân cực. 5.2 Young, vị trí vân và khoảng vân. 5.3 Giao thoa màng mỏng, đếm đảo pha ở hai bề mặt. 5.4 Nhiễu xạ một khe, bao vân và cách tử. |
| 6 · Vật lí hiện đại, Ch. 16–17 | 6.1–6.4 | 6.1 Quang điện, ngưỡng và thế hãm. 6.2 Photon, giới hạn bước sóng tia X và dịch Compton. 6.3 Bước sóng de Broglie và kiểm tra gần đúng phi tương đối tính. 6.4 Hệ thức bất định và điều kiện áp dụng. |

## Solver và bốn workbench

Pure TypeScript trong `src/domain/physics/`. Input phân biệt bằng `model`; dùng SI vào lõi, chuyển ° hoặc các tiền tố ở rìa và ghi đơn vị hiển thị. Giá trị hữu hạn. Kết quả là `ok` với số liệu và các bước công thức/thế số/kết luận, hoặc `invalid` với mã lỗi ổn định và phản hồi thân thiện. Trường hợp giới hạn vật lý hợp lệ (ví dụ phản xạ toàn phần, $q=0$, dưới ngưỡng quang điện) có kết quả được mô tả. Công thức có cực hoặc mô hình nằm ngoài miền hỗ trợ trả lỗi trước khi chia/cấp phát. Biểu đồ chỉ cần số mẫu hữu hạn, có nhãn trục/đơn vị và số liệu tóm tắt bằng chữ.

| Lab | Dạng bài được giải trong v1.6 | Hiển thị và kiểm nghiệm |
| --- | --- | --- |
| `physics-electrostatics` | Chồng chất $\vec E$ và $V$ do điện tích điểm; Gauss mặt cầu bao điện tích hay trường đối xứng cầu phía ngoài; tụ phẳng lý tưởng với điện môi lấp kín | Vectơ trên trục, mốc $V=0$ ở vô cực, so sánh giữ $Q$ với giữ $V$. Giới hạn tối đa 8 điện tích trong Lab. Phân biệt điện thông tổng với trường tại điểm. |
| `physics-circuits` | Kirchhoff hai vòng thụ động có nhánh điện trở chung; quá độ RC/RL với điều kiện đầu khai báo; RLC nối tiếp trạng thái xác lập | Sơ đồ có chiều dòng/cực nguồn, số dư phương trình, đáp ứng theo $t/\tau$, pha của điện áp so với dòng. Nguồn dương là độ tăng thế khi đi theo chiều vòng tương ứng. RLC dùng $f>0$, $L,C>0$, $R\ge0$ và báo kỳ dị khi tổng trở gần 0 so với thang thành phần. |
| `physics-electromagnetism` | Lorentz với $\vec v$ nằm theo $+x$, $\vec B$ theo $+z$ hoặc $-z$; dây thẳng dài lý tưởng; Faraday với từ thông có dấu; sóng phẳng chân không | Vectơ lực, bán kính nếu có quỹ đạo cong, suất điện động có dấu theo pháp tuyến đã chọn, $E_0/B_0$ và $I$ trung bình. $qB=0$ chuyển động thẳng hoặc đứng yên nếu $v=0$. |
| `physics-optics` | Snell và phản xạ toàn phần; Young; màng mỏng ở tới vuông góc; tối một khe Fraunhofer; quang điện | Góc tính từ pháp tuyến. Tại góc giới hạn, tia khúc xạ tiếp tuyến. Với Young dùng gần đúng góc nhỏ và nêu điều kiện. Màng mỏng chỉ báo hiệu pha modulo $2\pi$ nếu có hai tia phản xạ. Một khe phân biệt vân tối có vị trí hữu hạn, hướng tiếp tuyến và bậc không tồn tại. Trong mô hình quang điện lý tưởng, dưới ngưỡng không phát xạ và đúng ngưỡng có động năng cực đại bằng 0. |

Nội dung chưa có mẫu solver riêng, như Compton, de Broglie, bất định, cách tử và máy biến áp, vẫn có ví dụ tính độc lập và thực hành có đáp án. Bước có panel physics phải gắn preset cùng kind và đúng model của ví dụ. Bước không có model phù hợp dùng quiz, bộ chấm số độc lập hoặc thẻ trung tính. Lab tự do có thể dùng preset mặc định.

Kết quả định lượng dùng `NumericStepChallenge` với `targetValue`, `unitLabel`, `tolerance` và phản hồi sai đơn vị/dấu. `solutionLatex` chứa một biểu thức KaTeX thuần, văn giải thích nằm ở `solutionSummary`. Khi đề yêu cầu làm tròn, chọn tolerance nhỏ hơn nửa đơn vị ở hàng cuối nhưng chứa cả đáp án làm tròn lẫn giá trị chính xác được workbench hiển thị. Pin hai đáp án này và một giá trị kế cận trong test. Chuỗi suy luận và trường hợp có nhiều cách làm được tự chấm bằng barem trong Exam Arena.

### Bộ kết quả độc lập dùng chung cho test, bài giải và QA

| Dạng | Dữ kiện | Kết quả mong đợi |
| --- | --- | --- |
| Điện tích điểm | Tại gốc, hai điện tích $+1\,\mathrm{nC}$ ở $x=-1,+1\,\mathrm m$, $k=8.9875517923\times10^9$ SI | $E_x=0$ do triệt tiêu, $V=17.9751035846\,\mathrm V$ do cộng vô hướng. |
| Điện môi | $C_0=2\,\mathrm{\mu F}$, $V_0=10\,\mathrm V$, $\kappa=3$ | Giữ $Q$ có $Q=20\,\mathrm{\mu C}$, $V=10/3\,\mathrm V$. Giữ $V$ có $Q=60\,\mathrm{\mu C}$. |
| Hai vòng | Ma trận $[[6,-2],[-2,6]]\,\Omega$, hai vế phải $10,2\,\mathrm V$. Hai dòng tham chiếu cùng chiều kim đồng hồ, với cực dương nguồn trái ở trên và cực dương nguồn phải ở dưới. | $I_1=2\,\mathrm A$, $I_2=1\,\mathrm A$, nhánh chung theo chiều vòng 1 là $1\,\mathrm A$. |
| RC nạp | $V_s=10\,\mathrm V$, $R=1\,\mathrm{k\Omega}$, $C=1\,\mathrm{mF}$, $V_C(0)=0$, $t=1\,\mathrm s$ | $\tau=1\,\mathrm s$, $V_C=10(1-e^{-1})\approx6.321205588\,\mathrm V$. |
| RLC cộng hưởng | $R=10\,\Omega$, $L=0.1\,\mathrm H$, $C=0.001\,\mathrm F$, $f=100/(2\pi)\,\mathrm{Hz}$, $V_\mathrm{rms}=20\,\mathrm V$ | $\omega=100\,\mathrm{rad/s}$, $X_L=X_C=10\,\Omega$, $Z=10\,\Omega$, $I_\mathrm{rms}=2\,\mathrm A$, $P=40\,\mathrm W$. |
| Lorentz và Faraday | Lorentz $q=-2\,\mathrm{\mu C}$, $v_x=3\,\mathrm{m/s}$, $B_z=0.5\,\mathrm T$. Faraday $N=10$, $\Phi:0.02\to0.05\,\mathrm{Wb}$ trong $0.1\,\mathrm s$ | $F_y=+3\,\mathrm{\mu N}$. $\mathcal E=-3\,\mathrm V$ theo quy ước pháp tuyến dương. |
| Snell và Young | $n_1=1.5,n_2=1,\theta_i=50^\circ$. Young $\lambda=600\,\mathrm{nm}$, $L=2\,\mathrm m$, $d=0.5\,\mathrm{mm}$ | Phản xạ toàn phần, không có góc khúc xạ thực. Khoảng vân $2.4\,\mathrm{mm}$. |
| Nhiễu xạ và quang điện | Khe $a=0.20\,\mathrm{mm}$, $\lambda=400\,\mathrm{nm}$, $L=2\,\mathrm m$. Photon $2\,\mathrm{eV}$, công thoát $3\,\mathrm{eV}$ | Tối bậc một cách tâm $\approx4\,\mathrm{mm}$; không có electron phát xạ với photon $2\,\mathrm{eV}$. |

## Nền tảng, sổ tay và đề luyện

- Manifest `epn1096`, nhãn `UET · EPN1096`. Bốn loại panel/lab khai báo trong type chung, dispatch theo kind qua một panel physics dùng cho Learn và Labs. Không phân nhánh UI theo ID môn. Chỉ kích hoạt qua registry sau khi kiểm thử đủ môn.
- Kế thừa Focus Tunnel `Alt+F`, Sprint `15:00`, Predict-Then-Reveal, tự lưu bài và quy tắc ghi một lượt hoạt động khi hoàn thành bước lần đầu. Sổ tay qua `formulaSections` và tab manifest **Đổi đơn vị & Chọn công thức**. Phần bảng ghi các tiền tố $\mu$, n, m, k, eV↔J, peak/RMS, quy ước dấu và điều kiện áp dụng.
- Dùng luồng đề 100% tự luận đã có. `EPN1096-DE01` và `EPN1096-DE02` đều **90 phút, 6 câu, 10.0 điểm, 0 trắc nghiệm**. Thang theo câu lần lượt `[1.5, 1.75, 1.75, 1.5, 1.75, 1.75]`. Các ý tự chấm tính theo bội 0.25 điểm. Lời giải đi từ hình/chiều và dữ kiện đến tính toán, đơn vị và kiểm tra. Barem riêng cho mô hình, định luật, biến đổi và kết quả khi thích hợp.
- **DE01 · Điện–Từ**. Sáu câu lần lượt về Coulomb/Gauss, điện thế/tụ, Kirchhoff, RC, Lorentz/Ampère và Faraday/RL. **DE02 · AC, sóng, quang và lượng tử**. Sáu câu về RLC, sóng EM, Snell/Young, màng mỏng/nhiễu xạ, quang điện/Compton và de Broglie/bất định. Gắn nhãn “Đề luyện biên soạn theo học liệu”.

## Tiêu chí nghiệm thu

- Toàn vẹn 6 chặng × 4 bài, tối thiểu 72 micro-step và 24 worked example. Ch. 1–17 được map từng bài, mỗi bài có bài thực hành với kiểm tra hoặc phản hồi, và mỗi đề có 6 câu với tổng barem 10.0. IDs không trùng, LaTeX hợp lệ, preset và lời giải khớp bộ số độc lập.
- Engine kiểm tra biên, dấu, đơn vị và giới hạn theo bảng. App test kiểm tra registry, sổ tay, quiz/trace/numeric cũ và lần hoàn thành đầu tiên chỉ cộng một hoạt động. Kiểm tra cả nộp đề tự luận và lịch sử, không hiện `TN: 0/0`.
- `npm run typecheck; npx vitest run; npm run build` và Chromium `1440×900` Sáng/Tối, `390×844` kiểm tra math/console/overflow trên Learn, Labs, Exam và Dashboard. Kiểm tra qua app thật với callback lưu tiến độ. Giữ nguyên số chặng/bài của ba môn hiện có và nâng tổng số môn active lên 4 khi kích hoạt EPN1096. Đồng bộ version, title và changelog khi triển khai release được duyệt.
