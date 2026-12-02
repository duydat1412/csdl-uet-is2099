# STUDYHUB Liqui Rollout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Chuyển UI của năm scene STUDYHUB sang Liqui và Radix Icons, ưu tiên component registry có animation phù hợp với từng thao tác.

**Architecture:** Lấy component đã xác nhận từ registry và xây một lớp shell chung ở ngoài `SceneTransition`. Mỗi scene quản lý state panel riêng, tiếp tục gọi store và logic nghiệp vụ hiện có. Panel đọc, editor và workbench có bề mặt phẳng để chữ, công thức và biểu đồ rõ ràng.

**Tech Stack:** React 19, Vite 6, Tailwind 4, Liqui Design, Base UI, Radix Icons, ba module trang trí GlinUI, Motion hiện có của app, Vitest, Chromium Playwright và Safari/WebKit thực tế để QA.

**Spec:** [STUDYHUB · Thiết kế Liqui toàn hệ thống](../specs/2026-12-01-studyhub-liqui-rollout-design.md)

## Global Constraints

- Baseline triển khai là `main` Beta v1.7 tại `88fc474` hoặc hậu duệ đã kiểm tra. Pilot `4880d15` là tham chiếu UX. Thực thi trong worktree riêng từ `origin/main` mới nhất đã xác nhận, với nhánh `codex/liqui-rollout`. Tránh mang cả patch pilot lên baseline mới.
- Chốt baseline sau khi phiên ảnh neo PHI1002 kết thúc. Ghi phạm vi ảnh thật đã nghiệm thu. Nếu phần ảnh đã có commit, dùng baseline chứa commit đó. Nếu phần ảnh vẫn là thay đổi local, giữ nguyên working tree gốc và đưa đúng diff cùng asset đã nghiệm thu vào một commit tiền đề trong worktree rollout. Soát từng đường dẫn và giữ các block chưa có ảnh ở chế độ neo văn bản.
- Khóa bản registry đã duyệt và package đã thử. Pilot dùng `@liqui-design/glass@0.8.0`, `@base-ui/react@1.9.0`, `@radix-ui/react-icons@1.3.2`. Thêm `@liqui-design` mà vẫn giữ registry Skiper/Vengeance. `components.json` và `src/lib/utils.ts` đang có trên đĩa nhưng chưa được theo dõi trên `main` quan sát được. Trong worktree sạch, xác nhận chúng đã vào nhánh đích hoặc mang vào đúng các phần cấu hình cần dùng, với diff và giấy phép đã kiểm tra.
- Lấy `AuroraBackground`, `DotPattern` và `BlurFade` từ GlinUI tại commit `62134ef0dafc2fc1c85d221a23c562ba0519669d` (published `@glinui/ui@0.1.1`). Chỉ import các module cục bộ đã chọn. Liqui giữ toàn bộ animation của control. `SceneTransition` tiếp tục dùng Motion của app.
- Giữ nguyên storage key, định dạng dữ liệu hiện có, manifest, phép chấm, timer, pipeline TipTap và hợp đồng Groq. Dùng dữ liệu thử nghiệm cục bộ hoặc mock route để kiểm tra chấm lỗi, tránh đưa khóa Groq vào fixture.
- Dùng Radix Icons cho các UI Liqui đã di trú, Be Vietnam Pro với `tabular-nums` cho số liệu. Duy trì `--coach-*` amber và `--error-*`. Tiếng Việt là ngôn ngữ chính của label và accessible name.
- Hỗ trợ viewport 320, 390, 768, 1024 và 1440 px, `prefers-reduced-motion`, `prefers-reduced-transparency` và mobile touch 44 × 44 CSS px cho các thao tác chính. Lookup component và bằng chứng về motion xem trong spec.
- Chạy `npm run typecheck`, `npx vitest run`, `npm run build`, `git diff --check` sau mỗi phase. Dùng `;` trong PowerShell 5.1. Chỉ stage đường dẫn code/docs được thực hiện. Giữ `materials/` trong danh sách loại trừ.

## Review Focus

1. Môn có ít chặng hơn cần giữ scroll và hero khi đổi Dashboard tab. Task 3 kiểm tra node, state, scroll và chuyển động.
2. Resize khi đang học hoặc IME đang soạn bài cần giữ cùng TipTap instance, nội dung và selection. Task 4 có bài thử riêng trên mobile và desktop.
3. Menu sát mép hoặc sau khi đóng bằng bàn phím cần không bị cắt, mở/đóng có chuyển động và trả focus. Task 1 và 2 kiểm tra cả hai chiều trên portal.
4. Đổi đề lúc đồng hồ chạy và retry Groq sau lỗi mạng cần giữ phiên, ngăn mất bài hoặc lưu hai lần. Task 5 có bước thử xuyên luồng.
5. Bản ghi từ Beta v1.7, engine Safari/Firefox và thiết lập accessibility cần dùng được khi nâng cấp và khi quay lại release trước. Task 6 lưu bằng chứng riêng.

## Bản đồ file triển khai

| Nhóm | File chính và trách nhiệm |
| --- | --- |
| Registry và tokens | `src/components/ui/liqui/` chứa component, dependency registry kèm theo và nguồn/giấy phép. `src/styles/liqui-theme.css` map token của Liqui. `src/components/common/Surface.tsx` render nền đọc phẳng. `components.json`, `src/lib/utils.ts`, `package.json`, `package-lock.json`, `vite.config.ts`, `src/main.tsx` nối registry, CSS, build và test. |
| Nền và chuyển động trang trí | `src/components/ui/glin/aurora-background.tsx`, `dot-pattern.tsx`, `blur-fade.tsx` và `LICENSE`/`README.md` lưu source đã khóa. `src/styles/glin-decor.css` chứa `aurora-shift` và quy tắc mobile/accessibility. Home và Dashboard import riêng module cần dùng. |
| Shell | `src/platform/ui/LiquiAppShell.tsx` giữ provider điều hướng cùng panel. `src/App.tsx` nối store và route. `src/platform/ui/ChangelogModal.tsx`, `CommandPalette.tsx`, `SceneTransition.tsx` quản lý overlay và chuyển scene. `src/platform/pages/HomePage.tsx` dùng shell chung. |
| Dashboard | `src/platform/pages/DashboardPage.tsx` chỉ đạo state màn hình. `src/platform/pages/CourseProgressTabs.tsx` giữ tab tiến độ cục bộ, vùng cuộn và các panel. |
| Learn và editor | `src/platform/pages/LearnPage.tsx`, `src/components/layout/TopStudyBar.tsx`, `SplitStudyWorkspace.tsx`, `ReferenceDrawer.tsx`, `src/components/story/MicroStepStream.tsx`, `InlineQuizCheck.tsx`, `src/components/workbench/EssayRecallWorkspace.tsx`, `RichEssayEditor.tsx`, `EssayRubricFeedback.tsx` dùng component từ bảng spec. |
| Labs và Exam | `src/platform/pages/LabsPage.tsx`, `ExamArenaPage.tsx`, `EssayExamArena.tsx`, `src/components/workbench/WorkbenchHost.tsx`, `DsaPlayback.tsx`, `DsaWorkbenchPanel.tsx`, `PhysicsWorkbenchPanel.tsx`, `NumericStepChallenger.tsx`, `PhysicsNumericInput.tsx`, `SQLWorkbench.tsx`, `SchemaMapperWorkbench.tsx`, `NormalizationWorkbench.tsx`, `DescriptiveStatsWorkbench.tsx`, `BayesExplorerWorkbench.tsx`, `DistributionSimulatorWorkbench.tsx`, `InferenceCIWorkbench.tsx`, `DsaGraphWorkbench.tsx`, `DsaLinearWorkbench.tsx`, `DsaSortHeapWorkbench.tsx`, `DsaTreeHashWorkbench.tsx`, `PhysicsElectrostaticsWorkbench.tsx` là các điểm audit đã thấy kính cũ hoặc control liên quan. |
| QA và release | `scripts/liqui-smoke.py` chạy Chromium qua app thật cho animation, focus, scroll và responsive. `docs/superpowers/reports/2026-12-01-studyhub-liqui-rollout-qa.md` ghi kết quả và phiên bản browser khi thực thi. `AGENTS.md`, `dir-tree.md`, `src/platform/version.ts` và `index.html` cập nhật theo mốc tích hợp. |

### Task 1 · Chốt registry, token và kiểm tra component độc lập

**File:** `components.json`, `src/lib/utils.ts`, `package.json`, `package-lock.json`, `vite.config.ts`, `src/main.tsx`, `src/styles/liqui-theme.css`, `src/styles/glin-decor.css`, `src/components/ui/liqui/`, `src/components/ui/glin/`, `src/components/common/Surface.tsx`, `scripts/liqui-smoke.py`.

**Giao diện:** `Surface` nhận props chuẩn của một `div`, bao gồm `className` và `children`. Các component Liqui giữ API của registry, kể cả `SelectTrigger`, `SelectContent`, `TabsIndicator`, `TabBarItem`, `DrawerContent`, `DialogContent` và `ToolbarButton`. Khai báo tương thích `--lq-*` dùng được tại các portal dưới `html`.

- [ ] **1.1 Dựng baseline.** Tạo worktree, chạy `npm ci` và ba lệnh dự án. Ghi commit, phiên bản Node/npm, benchmark Dashboard cũ và cảnh báo bundle hiện có. Dùng hồ sơ browser mới để baseline và candidate đo cùng cách.
- [ ] **1.2 Ghi bài thử component đỏ.** Trong `scripts/liqui-smoke.py`, tạo kiểm tra `stock_select_animates_open_and_close`, `stock_tab_indicator_moves`, `drawer_animates_and_returns_focus`, và `preferences_disable_decorative_effects`. Kịch bản cần ghi nhiều frame trung gian, kiểm tra focus và phát hiện cả popup đóng mà không chạy transition. Chạy với trang dev fixture riêng tại `?liqui-fixtures=1` trong worktree trước khi cài để xác nhận chưa có component.
- [ ] **1.3 Lấy registry.** Thử lệnh `npx shadcn@latest add https://liqui.design/r/select.json https://liqui.design/r/tabs.json` trong checkout thử, diff tất cả file CLI chạm rồi nhập source dưới `src/components/ui/liqui/`. Cùng cách này lấy `tab-bar`, `toolbar`, `toggle`, `toggle-group`, `switch`, `button`, `dialog`, `alert-dialog`, `drawer`, `collapsible`, `accordion`, `progress`, `tooltip`, `radio-group`, `checkbox`, `number-field`, `slider`, `input`, `toast` khi task có điểm gọi. Lấy dependency registry được khai báo, ví dụ lens của Tab Bar. Không thay thế toàn bộ cấu hình shadcn hiện hữu. Trong `src/components/ui/liqui/README.md` ghi nguồn từng item, ngày lấy, hash, phiên bản package và các sửa khác upstream. Bảo toàn MIT notice.
- [ ] **1.4 Nối tokens và render.** Tạo `liqui-theme.css` cho light/dark, motion/transparency và lớp portal. Dùng `--lq-text`, `--lq-text-dim`, `--lq-tint`, `--lq-tint-deep`, `--lq-accent`, `--lq-scrim` theo bảng ở spec, với đọc nội dung phân biệt rõ. `Surface` chỉ render nền nội dung phẳng. Nếu Vitest gặp import CSS từ kernel bên ngoài, điều chỉnh `test.server.deps.inline` cho package Liqui đã xác nhận lỗi. Dùng dev fixture thật để đo animation, không mock lớp kính trong browser test.
- [ ] **1.5 Nhập ba module GlinUI.** Từ commit đã khóa trong spec, lấy ba file dưới `packages/ui/src/components/` và MIT `LICENSE`. Dùng `cn` chung. Lấy duy nhất keyframes `aurora-shift` đã kiểm tra trong `apps/docs/tailwind.config.ts` sang Tailwind 4. `BlurFade` bản đã khóa cần guard `IntersectionObserver` trước khi đăng ký và hiển thị trạng thái cuối nếu API vắng mặt. Ghi nguồn và thay đổi trong `src/components/ui/glin/README.md`. Kiểm tra fixture `decor_keeps_content_and_focus_available` và `decor_is_static_in_reduced_modes`.
- [ ] **1.6 Chạy component gate.** Kiểm tra Select/Drawer/Dialog có cả enter/exit, Tabs không teleport, Toolbar keyboard đúng và Tab Bar upstream có spring. Với popup dùng `scale-*` của Tailwind 4, kiểm tra `transitionProperty` chứa `scale` khi cần. Nếu lỗi, sửa một lần trong source chung rồi ghi diff ở `README.md`. Xác nhận fixture Aurora có animation desktop và dừng trên mobile/reduced-motion. Chạy gate chuẩn, staging file Task 1 và commit `feat: add Liqui and GlinUI foundations`.

### Task 2 · Chuyển shell, Home, tìm kiếm và đổi môn

**File:** `src/platform/ui/LiquiAppShell.tsx`, `src/App.tsx`, `src/platform/ui/ChangelogModal.tsx`, `src/platform/ui/CommandPalette.tsx`, `src/platform/ui/SceneTransition.tsx`, `src/platform/pages/HomePage.tsx`, `src/platform/platformApp.test.tsx`, `scripts/liqui-smoke.py`.

**Giao diện:** `LiquiAppShell({ route, activeCourse, courses, focusMode, theme, onNavigate, onSelectCourse, onThemeChange, onOpenSearch, onOpenChangelog, renderScene })`. IDs là `HubRouteId` và `CourseManifest['id']`, `theme` là `ThemeMode`. `renderScene(route: HubRouteId): ReactNode`. Route từ `useHub()` là nguồn duy nhất cho Tab Bar. Phím tắt hiện tại vẫn được dispatch từ `App.tsx`.

- [ ] **2.1 Ghi test trước.** Thêm `keeps-shell-mounted-while-routing`, `global-course-select-changes-course`, `keeps-learn-mounted-when-focus-hides-chrome`, `command-palette-focus-and-keyboard` vào integration hoặc browser test tương ứng. Assert ID `aria-controls` của tab trỏ đến panel, focus quay lại trigger sau Escape và lựa chọn theme lưu qua reload.
- [ ] **2.2 Lắp Tab Bar chính thức.** Bổ sung hai điểm compose mỏng tại copy registry nếu cần để đặt toolbar quanh `bar` và render `Tabs.Panel` scene trong cùng `Tabs.Root`. Giữ engine spring và logic pointer từ upstream. Giữ root ở ngoài `SceneTransition`; khi Focus Mode ẩn thanh, Learn panel vẫn cùng instance. Dev fixture ép cả resize 320 → 1440 và hai lần click nhanh để phát hiện lens đo hình sai.
- [ ] **2.3 Lắp toolbar và Select toàn cục.** `Select` chọn môn, `ToggleGroup` chọn theme đúng một giá trị. Changelog dùng Liqui Dialog. Command Palette dùng Liqui Dialog và Input với danh sách lệnh inline. Tìm kiếm focus input, mũi tên đổi active item, Enter chạy lệnh một lần, Escape đóng, trả focus về trigger hoặc fallback hợp lý khi route vừa đổi. Giữ `Ctrl/Cmd+K` và `Alt+1…5`, `Alt+F`.
- [ ] **2.4 Dùng chung chrome trên Home.** Gộp các route entry point và thao tác theme/search của header Home vào shell. Giữ link Phương pháp/Học phần trong nội dung trang để các anchor vẫn truy cập được. So sánh trước/sau với bản pilot dùng Radix, số 0 trơn.
- [ ] **2.5 Gắn nền và reveal của Home.** `AuroraBackground` nằm sau hero như sibling, với hai blob, 18 giây, màu theo theme, tĩnh dưới 768 px. `BlurFade` giữ một instance quanh công thức trong `SHOWCASE_MODES`, bỏ animation `motion.div` cũ của chính khung công thức. Dùng `once`, `duration={240}`, `blur={2}`, `yOffset={6}`. Test nút CTA bấm được ngay, click đổi công thức không chạy lại reveal, reduced-motion hiển thị ngay và reduced-transparency có nền đặc. Chạy gate, staging file Task 2 và commit `feat: migrate StudyHub navigation and home to Liqui`.

### Task 3 · Dashboard và tiến độ độc lập

**File:** `src/platform/pages/DashboardPage.tsx`, `src/platform/pages/CourseProgressTabs.tsx`, `src/platform/platformApp.test.tsx`, `scripts/liqui-smoke.py`.

**Giao diện:** `CourseProgressTabs({ courses, currentCourseId, renderProgress })`, với `renderProgress(course: CourseManifest): ReactNode`. `currentCourseId` dùng để khởi tạo và sync khi học phần toàn cục thực sự đổi. Giá trị `viewedCourseId` chỉ thuộc component này.

- [ ] **3.1 Tái hiện lỗi cũ.** Thêm `only-dashboard-progress-panel-changes-when-switching-viewed-course`. Từ môn có nhiều chặng, bấm sang môn ít chặng và xác nhận `activeCourseId`, lesson CTA, history, hero và heatmap node không đổi. Đo `scrollY` với sai số tối đa 2 px khi người dùng đã ở gần đáy. Chạy trước khi đổi để xác nhận lỗi remount tồn tại trên baseline.
- [ ] **3.2 Thay hàng nút bằng Liqui Tabs.** Render `TabsIndicator` upstream, các tab bằng nhau, `TabsPanel` bật theo state cục bộ. Dự trữ chiều cao panel dài nhất và giữ panel ẩn `inert`/không có trong accessibility tree. Khi đổi môn bằng header, reset `viewedCourseId` về môn mới. Ở 320 px, nếu cần cuộn thì cuộn ngang đúng vùng tab.
- [ ] **3.3 Đưa các bề mặt Dashboard về quy tắc chung.** Hero có CTA Liqui Button và `DotPattern` tĩnh thay lưới trang trí. Mục tiêu dùng Toggle Group và Progress, reset dùng Alert Dialog. Heatmap, lịch sử và vòng mục tiêu là nội dung phẳng hoặc dữ liệu hiển thị. Kiểm tra DotPattern không nhận pointer, bố cục hero giữ nguyên kích thước, hủy reset giữ dữ liệu, đồng ý gọi reset một lần và số liệu dùng Be Vietnam Pro.
- [ ] **3.4 Xác minh.** So ảnh desktop/mobile sáng/tối với pilot. Đo chuyển động trung gian của indicator, không xem ảnh đứng yên là bằng chứng motion. Chạy smoke và gate. Stage hai file Dashboard, test chạm và commit `feat: migrate the progress dashboard to Liqui`.

### Task 4 · Learn, Drawer và TipTap

**File:** `src/platform/pages/LearnPage.tsx`, `src/components/layout/TopStudyBar.tsx`, `SplitStudyWorkspace.tsx`, `ReferenceDrawer.tsx`, `src/components/story/MicroStepStream.tsx`, `InlineQuizCheck.tsx`, `src/components/workbench/RichEssayEditor.tsx`, `EssayRecallWorkspace.tsx`, `EssayRubricFeedback.tsx`, các test cùng tên và `src/platform/platformApp.test.tsx`.

**Giao diện:** Giữ nguyên props `SplitStudyWorkspace`, `ReferenceDrawer`, `RichEssayEditor` và `EssayRecallWorkspace`. Các thao tác toolbar TipTap đi qua editor instance hiện có. `referenceOpen`, `externalReferenceOpen` và `focusMode` tiếp tục dùng handler hiện hành.

- [ ] **4.1 Ghi test cho mất state.** `preserves-workbench-across-mobile-pane-and-width-change`, `drawer-refocuses-its-trigger-and-falls-back-to-formulas`, `preserves-tiptap-range-through-font-and-size-selects`, `does-not-write-format-on-locked-editor`. Với rich text chọn một khoảng ký tự, đổi Select, assert mark chỉ áp dụng cho khoảng đó, caret/selection không nhảy sang block khác. Chạy test frontend trước sửa.
- [ ] **4.2 Di trú chrome Learn.** Chọn bài bằng Select nhóm theo chặng, toolbar chứa Sprint/trước/sau/sổ tay, Switch điều khiển Focus Mode. Chuyển mobile pane sang Tabs trong cùng cây nội dung, từ 1024 px giữ layout 45/55. Dùng CSS hiển thị và preserve mount thay vì render hai bản editor cho hai breakpoint.
- [ ] **4.3 Di trú Drawer và microstep.** Dùng Liqui Drawer side phải desktop, bottom mobile, nút đóng accessible và Tabs cho nội dung theo manifest. Dùng Collapsible cho microstep riêng, Accordion nếu nhóm tuân quy tắc mở mục. Bảo toàn các gate Predict-Then-Reveal và activity dedupe. Kiểm tra đọc bảng Z/t/Big-O có thể cuộn đúng vùng.
- [ ] **4.4 Di trú trình soạn.** Dùng Toolbar, Toggle, Toggle Group, Select theo bảng spec. Khi kích hoạt Select bằng chuột hoặc bàn phím, nhớ range trước khi trigger lấy focus; restore vào đúng block trước khi gọi command. Khóa editor giữ chỉ đọc, giao diện mở khóa không tạo editor instance mới ngoài chủ đích. Giữ nguyên pipeline `normalizeToEditorHtml` / `extractPlainTextFromHtml`.
- [ ] **4.5 Chạy QA Learn.** Chạy `npx vitest run src/components/layout/ReferenceDrawer.test.tsx src/components/workbench/RichEssayEditor.test.tsx src/components/workbench/EssayRecallWorkspace.test.tsx src/platform/platformApp.test.tsx`. Qua bản thật với gõ Telex/IME, đổi mobile pane, Alt+F, resize, chọn cỡ chữ và quay lại bài đang soạn, kiểm tra draft sau reload. Với PHI1002, kiểm tra một block có ảnh tải thành công và ẩn khi mở box viết, cùng một block chưa có ảnh vẫn có neo văn bản. Chạy gate chuẩn và commit `feat: migrate study workspace and editor controls to Liqui`.

### Task 5 · Labs, Exam và báo trạng thái

**File:** `src/platform/pages/LabsPage.tsx`, `ExamArenaPage.tsx`, `EssayExamArena.tsx`; `src/components/workbench/` theo bản đồ; `src/platform/pages/EssayExamArena.test.tsx`, `src/platform/platformApp.test.tsx`, `src/components/workbench/workbench.test.tsx`.

**Giao diện:** Giữ `WorkbenchHost`, `ExamArenaPage`, `EssayExamArena` props và các luồng callback hiện hành. Dùng shared primitive thay lớp bề mặt trên UI. Bọc tác vụ đổi đề trong xác nhận khi mắc điều kiện mất dữ liệu, rồi chuyển đến handler reset có sẵn.

- [ ] **5.1 Tạo bài thử cho lớp UI.** Thêm `keeps-lab-preset-and-empty-numeric-input`, `cancels-paper-switch-without-resetting-writing-or-timer`, `grades-offline-by-self-fallback-and-saves-once`. Khóa đúng đáp án MCQ/đề viết theo phase, đổi đề có xác nhận với timer/draft, mock lần đầu lỗi mạng và lần hai tự chấm/chấm lại. Chạy lỗi đỏ cho xác nhận đổi đề và smoke mới trước khi đổi.
- [ ] **5.2 Chuyển Labs và workbench.** Dùng `Select` cho lựa chọn lab/preset, Tabs cho mode có panel, Toolbar cho playback. Dùng Number Field/Slider ở các input phù hợp theo spec, giữ nhập âm/rỗng/đơn vị và tốc độ, tránh gửi event thay đổi hai lần. Với chart/graph/canvas/SQL dùng `Surface` hoặc container hiện hữu, giữ pointer và keyboard view. Bảo toàn engine/preset của cả năm course đang hoạt động.
- [ ] **5.3 Chuyển Exam.** Đề tĩnh dùng Select và Alert Dialog theo điều kiện `timerRunning`, đã nhập/chọn đáp án hoặc session đã có thời gian chạy. Nếu hủy giữ giá trị Select và timer/draft cũ. Radio Group chọn mode PHI1002 trước khi bắt đầu. Checkbox, Collapsible, Button xử lý bài và rubric. Progress/Toast có thể bổ sung báo đang chấm/đã lưu; inline error và nút tự chấm phải tồn tại. Chuyển UI của `pendingDiscard` qua Alert Dialog, giữ logic bốc 2/9, thời hạn và one-time save.
- [ ] **5.4 Chạy regression.** `npx vitest run src/platform/pages/EssayExamArena.test.tsx src/platform/platformApp.test.tsx src/components/workbench/workbench.test.tsx`. Trên app thật kiểm thử DB lab, MAT1052, DSA trace, Physics numeric và PHI1002. Nộp một đề trắc nghiệm + viết, một đề viết hoàn toàn và một lượt PHI1002, mở Dashboard xem history; chốt điểm khi reload không nhân đôi. Chạy gate, stage file theo từng cụm và commit `feat: migrate labs and exam interfaces to Liqui`.

### Task 6 · Dọn thư viện cũ, nghiệm thu và chuẩn bị release

**File:** `src/platform/ui/GlassPrimitives.tsx`, `src/platform/ui/FloatingGlassDock.tsx`, `src/styles/design-system.css`, `vite.config.ts`, `package.json`, `package-lock.json`, `AGENTS.md`, `dir-tree.md`, `src/platform/version.ts`, `index.html`, `scripts/liqui-smoke.py`, `docs/superpowers/reports/2026-12-01-studyhub-liqui-rollout-qa.md`.

**Giao diện:** Entry point mặc định dùng shell Liqui đã duyệt. `HubState`, `ProgressState`, model của Exam và draft vẫn dùng dữ liệu cũ. Bản release trước là đường rollback giao diện.

- [ ] **6.1 Dọn kính cũ sau khi quét.** Chạy `rg -n 'IosGlassSurface|ReadingGlassPanel|LiquidGlassPill|HubKonstaShell|ios-frosted|@nkzw/liquid-glass|konsta' src vite.config.ts`. Thay những callsite còn lại bằng `Surface`, Liqui hoặc UI phẳng theo spec. Xóa wrapper và package chỉ sau khi không còn điểm gọi runtime. Xóa manual chunk `glass-ui` cũ. Chạy lại screen regression để xác nhận consumer ngoài Dashboard không mất CSS.
- [ ] **6.2 Chạy ma trận browser.** Mở app bằng `npm run dev -- --host 127.0.0.1 --port 5197 --strictPort`. Dùng `python scripts/liqui-smoke.py --url http://127.0.0.1:5197` với Chromium. Kiểm tra Firefox và Safari iOS thật hoặc simulator WebKit có phiên bản ghi lại. Chụp viewport 320/390/768/1024/1440, hai theme, Safari frost và chế độ giảm motion/transparency. Dùng fixtures đọc lại storage từ Beta v1.7, ghi rồi kiểm tra với baseline cũ trong profile riêng. Kiểm tra overlay sát cạnh, trang ngắn dài, IME, keyboard-only, focus ring và tương phản khi cuộn qua hero.
- [ ] **6.3 Đo ngân sách.** So hai production build, sum gzip JS thực tải đến Dashboard, gồm ba module GlinUI nếu đã tải theo luồng. Ngưỡng `+35 KiB`. Chụp ba trace Chrome 4× cho kịch bản scroll → tab → Select, so median p95, ngưỡng `+20%`. Tách lần mở đầu và lần mở lại để đánh giá cache. Đo riêng scroll và điều hướng Home với Aurora chạy và với nền tĩnh. Nếu Aurora làm hụt ngân sách hoặc khó đọc, chọn bản tĩnh rồi đo lại. Ghi số liệu, viewport và phiên bản trình duyệt.
- [ ] **6.4 Chuẩn bị bản phát hành.** Cập nhật danh mục file và quy ước icons trong `AGENTS.md`, bỏ dev fixture tạm nếu không còn được dùng. Sau khi duyệt Preview, cập nhật `APP_VERSION` và `<title>` cùng bản Beta v1.8. Chạy gate lần cuối, stage đường dẫn tường minh, commit `chore: finalize StudyHub Liqui UI rollout`. Việc push/deploy dùng quy trình phát hành của repo khi có yêu cầu.

- [ ] **6.5 Dọn tệp tạm của rollout.** Sau khi lưu báo cáo, ảnh và số liệu QA cần giữ, tắt các tiến trình test/preview đã mở cho rollout. Liệt kê theo đường dẫn và dung lượng các file/thư mục sinh ra riêng cho lần triển khai này, như scratch, bản sao kiểm thử, archive, trace và log tạm trong worktree hoặc `%TEMP%`. Trên Windows, xác minh đường dẫn tuyệt đối của từng thư mục trước khi xóa đệ quy và chỉ xóa các mục đã xác nhận thuộc rollout, đã hết dùng. Giữ tài liệu và dữ liệu học, tài sản dự án, bằng chứng được báo cáo tham chiếu, cache dùng chung và file bàn giao còn hiệu lực. Ghi dung lượng thu hồi vào báo cáo QA.

## Handoff cho Antigravity

Đọc spec và plan trước khi tạo worktree. Báo lại baseline, phiên bản registry đã khóa và kết quả component gate sau Task 1. Dùng mốc sau Task 3 để xem cùng một header và Dashboard trong app thật trước khi nhân rộng sang Learn, Labs và Exam. Khi hoàn tất, báo kết quả theo thứ tự component, scene, browser và dữ liệu. Báo rõ các điểm cần chỉnh upstream và bằng chứng kiểm tra còn thiếu.
