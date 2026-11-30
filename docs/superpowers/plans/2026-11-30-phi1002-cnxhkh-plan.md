# PHI1002 · Chủ nghĩa xã hội khoa học — Kế hoạch triển khai

> **Dành cho agent triển khai.** Antigravity thực thi theo từng task bằng `superpowers:executing-plans` và `superpowers:test-driven-development`. Dùng `studyhub-lesson-design` khi soạn bản đọc, keyword và barem. Dùng `systematic-debugging` để tái hiện lỗi và `verification-before-completion` trước khi kết luận. Cập nhật checkbox khi có bằng chứng.

**Mục tiêu.** Thêm 6 chuyên đề chứa 9 câu PHI1002, luồng đọc → viết → phản hồi, chấm ngữ nghĩa bằng Groq, tự chấm và đề luyện bốc 2/9 câu trong 60 phút.

**Kiến trúc.** Dữ liệu nguồn duy nhất trong `src/courses/cnxhkh/` phục vụ Learn, Labs, Exam và server. Manifest bật tính năng cùng bộ kiểu tự luận dùng chung. Vercel Function và Vite local dùng chung handler chấm, còn trình duyệt lưu nháp và lịch sử hiện có.

**Công nghệ.** React, TypeScript, Vite, Vitest, Vercel Functions, Groq Chat Completions Structured Outputs.

**Spec.** [Thiết kế PHI1002](../specs/2026-11-30-phi1002-cnxhkh-design.md)

## Ràng buộc chung

- Baseline `32f41b7` của Beta v1.6. Kiểm tra `git status --short --branch` trước khi bắt đầu và giữ các thay đổi sẵn có. Dùng một working tree cho toàn bộ tính năng, cập nhật `dir-tree.md` khi thêm đường dẫn.
- `id: 'cnxhkh'`, `code: 'UET · PHI1002'`, đúng 6 chuyên đề và 9 câu. Thi thử 2 ID khác nhau, 60 phút, 5 điểm/câu. Barem mỗi câu tổng `1000` đơn vị nguyên. Giữ cấu trúc bốn môn đang phát hành.
- `materials/` là nguồn cục bộ và phải nằm ngoài Git/Vercel. Với điểm có xuất xứ từ hướng dẫn chấm của lớp, giữ chứng cứ nguồn. Thiếu hướng dẫn chấm chính thức thì dùng nhãn **Barem luyện tập STUDYHUB**.
- `POST /api/grade-essay` nhận `questionId`, `rubricVersion`, `answer`. Giới hạn 12.000 điểm mã Unicode, thân 64 KiB và upstream 20 giây. Khởi điểm WAF là 10 yêu cầu/60 giây/IP. Biến Groq chỉ tồn tại ở server.
- Task 1 cho đến 7 theo thứ tự dưới đây. Mỗi task chạy ca hồi quy chỉ định trước và sau thay đổi. Đợt bàn giao để Codex review giữ toàn bộ kết quả trong working tree. Việc commit, đẩy và phát hành thực hiện theo yêu cầu riêng.

## Bản đồ file và chủ sở hữu

| Task | Đường dẫn | Trách nhiệm |
| --- | --- | --- |
| 1 | `src/domain/essay/types.ts`, `src/domain/essay/rubric.ts`, `src/domain/essay/rubric.test.ts`, `src/platform/types.ts`, `src/courses/cnxhkh/questions.ts`, `src/courses/cnxhkh/questions.test.ts` | Hợp đồng dữ liệu, tính điểm, nguồn và mẫu Câu 5. |
| 2 | `server/essay/groq.ts`, `server/essay/gradeEssay.ts`, `server/essay/gradeEssay.test.ts`, `api/grade-essay.ts`, `vite.config.ts`, `tsconfig.json` | Handler chung, adapter local/production, biên dịch và kiểm thử phía server. |
| 3 | `src/platform/essay/gradeEssayClient.ts`, `src/platform/essay/practiceDraft.ts`, `src/components/workbench/EssayRecallWorkspace.tsx`, `src/components/workbench/EssayRubricFeedback.tsx`, `src/components/workbench/EssayRecallWorkspace.test.tsx`, `src/components/layout/SplitStudyWorkspace.tsx`, `src/platform/pages/LearnPage.tsx`, `src/platform/pages/LabsPage.tsx` | Luồng đọc, viết, phản hồi và tự chấm dùng lại. |
| 4 | `src/courses/cnxhkh/questions.ts`, `src/courses/cnxhkh/questions.test.ts`, `src/courses/cnxhkh/gradingFixtures.ts`, `src/courses/cnxhkh/index.ts` | Hoàn thiện 9 câu, mẫu kiểm định và manifest có 6 chuyên đề. |
| 5 | `src/domain/essay/examAttempt.ts`, `src/domain/essay/examAttempt.test.ts`, `src/platform/essay/examAttemptStorage.ts`, `src/platform/store/hubStore.ts`, `src/platform/store/hubStore.test.ts` | Lượt thi, hạn nộp, nháp, lưu một lần và lịch sử. |
| 6 | `src/platform/pages/EssayExamArena.tsx`, `src/platform/pages/EssayExamArena.test.tsx`, `src/platform/pages/ExamArenaPage.tsx`, `src/platform/pages/DashboardPage.tsx`, `src/platform/pages/HomePage.tsx`, `src/platform/ui/FloatingGlassDock.tsx`, `src/App.tsx` | UI phòng thi, đường vào và hiển thị lượt thi từ manifest. |
| 7 | `src/courses/registry.ts`, `src/curriculum/curriculumIntegrity.test.ts`, `src/platform/platformApp.test.tsx`, `dir-tree.md` | Đăng ký khóa học và kiểm tra luồng App thật. |

## Ca biên cần khóa bằng kiểm thử

| Ca biên | Task sở hữu |
| --- | --- |
| Người học dùng đúng thuật ngữ nhưng nêu quan hệ ngược, hoặc viết rất mạch lạc nhưng bỏ một vế | 1 và 4 |
| Groq trả JSON đúng hình dạng nhưng lặp ID, trích dẫn không có trong bài hoặc trả `429` | 2 |
| Bấm chấm, sửa nháp hoặc đổi câu, rồi phản hồi của bản cũ mới tới | 3 |
| Mở lại sau hạn nộp, hoặc cố sửa nháp đúng lúc đồng hồ hết giờ | 5 |
| Bấm lưu hai lần rồi reload, hoặc đóng lượt thi với cả hai bài trắng | 5 và 6 |

### Task 1 · Khóa hợp đồng barem bằng Câu 5

**Giao diện.** `EssayQuestion { id, topicId, sourceNumber, sourceFile, prompt, blocks, rubricVersion, criteria }`. `EssayBlock { id, role, label, reading, highlights, mnemonic, keywords }`, với vai trò `concept | characteristics | conditions | application`. Thứ tự và quan hệ giữa các khối do tác giả khai báo qua `blocks` và `parentId` tùy chọn. `RubricCriterion { id, kind, description, blockIds, partialUnits, metUnits }`. `RubricLevel = 'missing' | 'partial' | 'met'`. `CriterionAssessment { criterionId, level, feedback, evidence }` với `evidence: string | null`. `EssayGrade { questionId, rubricVersion, source, criteria, totalUnits }`, nguồn `groq | self | blank`. `EssayStudySpec { questions, exam }` và `EssayExamSpec { id, questionCount, durationMinutes, totalPoints }` đưa vào tùy chọn `CourseManifest.essayStudy`. Dùng engine Lab `essay-recall` trong `LabToolDescriptor`.

- [ ] Viết test RED trong `rubric.test.ts` cho `scoreRubric(criteria, assessments): number`. Fixture Câu 5 có hai nhóm 450 đơn vị và diễn đạt 100 đơn vị. Kiểm tra `met/partial/missing` với mức `partialUnits = 225` của nhóm thứ hai trả `675`. Hai nhóm `missing` và diễn đạt `met` chỉ trả `100`. Từ chối ID thiếu/trùng/lạ, enum lạ, mức điểm sai và tổng tối đa khác `1000`.
- [ ] Viết test RED trong `questions.test.ts` cho `cnxhkh-q05`. Assert nguồn câu 5, hai vế có các tiêu chí nội dung độc lập, mỗi `blockId` trong barem trỏ tới một khối thật và mỗi cụm highlight xuất hiện trong bản đọc tương ứng.
- [ ] Chạy `npx vitest run src/domain/essay/rubric.test.ts src/courses/cnxhkh/questions.test.ts`. Xác nhận RED do còn thiếu hợp đồng hoặc dữ liệu.
- [ ] Tạo kiểu và `scoreRubric`, xuất Câu 5 đầu tiên từ `CNXHKH_QUESTIONS`. Soạn mức đạt cụ thể cho Câu 5 từ file Word, ghi nguồn và gắn với từng ý. Bộ 450/450/100 là fixture kiểm thử phép cộng, không áp trọng số đó cho mọi câu.
- [ ] Chạy lại hai test và `npm run typecheck`. Kỳ vọng PASS rồi bàn giao các kiểu ổn định cho Task 2 và 3.

### Task 2 · Chấm ngữ nghĩa bằng cùng một handler ở local và Vercel

**Giao diện.** `GradeEssayRequest { questionId: string; rubricVersion: string; answer: string }`. `GradeEssayResponse = { ok: true; grade: EssayGrade } | { ok: false; code: GradeEssayErrorCode }` trong `src/domain/essay/types.ts`. Mã lỗi lần lượt là `method_not_allowed`, `invalid_request`, `stale_rubric`, `too_large`, `rate_limited`, `unavailable`, `timeout`, `provider_error`. Client dùng thêm `network`. `createGradeEssayHandler({ getQuestion, assess, enabled }): (request: Request) => Promise<Response>` trong `server/essay/gradeEssay.ts`. `assessWithGroq({ question, answer, signal }): Promise<unknown>` trong `server/essay/groq.ts`, cho phép tiêm `fetch` trong test.

- [ ] Viết test RED cho handler. Mẫu hợp lệ nhận `200`, khớp phiên bản và luôn tính `totalUnits` bằng `scoreRubric`. Assert `405` cho phương thức khác, `400` cho JSON sai, câu không tồn tại, body sai kiểu hoặc bài trống, `409` cho phiên bản cũ và `413` cho quá 12.000 ký tự hay 64 KiB kể cả khi thiếu `Content-Length`. Ở mọi request không hợp lệ, mock provider có `0` lượt gọi.
- [ ] Thêm test `429` cho quota upstream, `503` cho tính năng tắt/thiếu key, `504` cho hết 20 giây và `502` cho output sai/ID trùng/quote không có trong bài. Test adapter Groq kiểm tra header chỉ dùng cấu hình server, `response_format` dùng schema strict, và payload provider chỉ có đề, barem và bài viết. Dùng fake timers và mock fetch, giữ test suite tách khỏi mạng.
- [ ] Chạy `npx vitest run server/essay/gradeEssay.test.ts`, xác nhận RED do thiếu handler. Sau đó triển khai handler, đếm điểm mã và byte trước khi chấm, đọc body có giới hạn, hủy upstream theo timeout, kiểm tra từng tiêu chí rồi mới trả điểm. Đặt đề và barem trong phần hướng dẫn chấm, phân định bài viết là dữ liệu để đánh giá. Trả mã lỗi đã định nghĩa cho client và giữ chi tiết phản hồi thô ngoài log.
- [ ] Nối hai adapter. Vercel dùng `api/grade-essay.ts`, Vite dùng middleware `configureServer` tại cùng đường dẫn và gọi chung factory. Đọc `.env.local` trong config server bằng `loadEnv` có chọn đúng biến, giữ khóa ngoài `VITE_*` và ngoài bundle. Mở phạm vi typecheck để bắt lỗi `server/`, `api/` và config. Dùng `@types/node` trực tiếp nếu bước typecheck cần kiểu Node.
- [ ] Chạy lại test và typecheck. Với dev server, gọi `/api/grade-essay` khi cấu hình tắt và xác nhận `503` có JSON. Build kiểm tra bundle client không chứa giá trị khóa thử nghiệm bằng cách dùng giá trị giả trong môi trường local. [Groq Structured Outputs](https://console.groq.com/docs/structured-outputs) · [Vite trên Vercel](https://vercel.com/docs/frameworks/frontend/vite)

### Task 3 · Tích hợp màn đọc → viết → phản hồi vào Learn và Labs

**Giao diện.** `EssayRecallWorkspace({ question, onComplete? })` nhận một câu. `EssayRubricFeedback({ question, grade?, onConfirmSelfGrade })` hiển thị phản hồi và cho tự chấm với lựa chọn `missing/partial/met` theo tiêu chí. `requestEssayGrade(input: GradeEssayRequest, signal: AbortSignal): Promise<GradeEssayResponse>` dùng API Task 2. `readPracticeDraft(questionId)` và `writePracticeDraft(questionId, draft)` lưu `{ phase, answer, revision, peekCount, grade?, gradedRevision? }` theo câu. Kết quả chỉ khớp khi cùng phiên bản barem và cùng lần sửa nháp.

- [ ] Viết test RED cho luồng bằng Câu 5. Assert thứ tự ID của khối đọc, sơ đồ và keyword giống nhau. Sau **Đã đọc, bắt đầu viết**, văn bản đầy đủ và mnemonic rời cây trợ năng, focus vào ô viết, tag từ khóa hiện. Với fake timers, `2999 ms` còn thấy khối xem nhanh, `3000 ms` đóng và focus về nút mở. Đi qua tab, rời câu và reload giữ đúng nháp/pha. Đọc hoặc chấm trắng không hoàn thành.
- [ ] Thêm test cho API đang chấm, thay đổi bản nháp hoặc đổi câu trước khi promise resolve. Phản hồi cũ không cập nhật điểm bản mới. `429` kể cả response HTML từ WAF, hoặc lỗi mạng, giữ nháp và mở tự chấm. Các lựa chọn tự chấm dùng cùng barem. Gọi hoàn thành sau kết quả hợp lệ, giữ đúng một lần ở Learn. Lab không có callback cộng hoạt động.
- [ ] Chạy `npx vitest run src/components/workbench/EssayRecallWorkspace.test.tsx` và kiểm tra RED. Triển khai màn dùng lại `SplitStudyWorkspace`. Thêm props tên tab và pane được chọn nếu cần, giữ mặc định cũ cho các môn còn lại. Trình bày schematic từ khối ý, hỗ trợ bàn phím và giữ mã màu/nhãn trong sáng, tối và giảm chuyển động.
- [ ] Nối Learn khi `course.essayStudy` có câu có ID bằng `currentLesson.id`. Giữ TopStudyBar và ReferenceDrawer. Dùng một bước `...-recall` cho mỗi bài để sau xác nhận gọi `completeStep(lessonId, stepId, 0, 1)`. Chỉ pane luyện tự luận được render nhánh này để văn bản đọc không còn lộ qua `MicroStepStream`. Nối Labs theo engine `essay-recall`, cho chọn hoặc bốc câu và giữ nháp theo câu.
- [ ] Chạy lại test Workbench và `npx vitest run src/platform/platformApp.test.tsx`. Bốn môn đang phát hành vẫn chạy nhánh cũ.

### Task 4 · Hoàn thiện 9 câu và manifest

**Giao diện.** `CNXHKH_QUESTIONS: readonly EssayQuestion[]` và `CNXHKH_COURSE: CourseManifest`. Lesson dùng ID câu, còn module dùng `cnxhkh-<topicId>`. Một Lab **Luyện tự do** dùng `essay-recall`. `essayStudy.exam` có `id: 'cnxhkh-random'`, `questionCount: 2`, `durationMinutes: 60`, `totalPoints: 10`. Giữ `exams: []` để manifest dùng mẫu bốc đề qua `essayStudy`, đăng ký registry tại Task 7.

- [ ] Mở bản Word từ đường dẫn của spec. Với từng câu, lập bản ghi nguồn theo số in, số vế, khối đọc, đáp án tham khảo, tiêu chí và các cách diễn đạt được chấp nhận. Giữ nguyên đề và phân biệt văn bản biên tập với ghi chú gợi nhớ do nhóm soạn.
- [ ] Thêm test RED cho chính xác các ID `cnxhkh-q01` đến `cnxhkh-q09`, số câu `[1,2,3,4,5,6,7,8,9]`, sáu nhóm `[workers, transition, democracy, alliances, ethnicity-religion, family]` với số bài `[2,2,1,1,2,1]`, tổng `1000` cho từng barem, đủ tiêu chí nội dung và diễn đạt, ID tiêu chí/khối duy nhất, `blockIds` và `parentId` hợp lệ, và các điểm tự chọn khớp barem. Chạy `npx vitest run src/courses/cnxhkh/questions.test.ts` và xác nhận RED do bộ câu chưa đủ.
- [ ] Soạn Câu 1–4 và 6–9, cập nhật Câu 5 nếu pilot thay đổi. Xuất ba bài kiểm định ngắn mỗi câu trong `gradingFixtures.ts` dưới dạng `{ questionId, answer, expectedLevels }`. Bộ này chỉ dùng trong kiểm thử. Với bài đủ ý, chỉ lối viết thay đổi và giữ nghĩa. Với bài nhồi từ khóa hoặc bỏ vế, chỉ rõ ID phải mất điểm. Từng chuyên đề ánh xạ đúng bảng ở spec. Tạo manifest và giữ đủ nhãn nguồn, ghi chú gợi nhớ và thứ tự khối theo câu.
- [ ] Chạy lại test câu hỏi và typecheck. Đối chiếu thủ công mỗi đề và barem với Word. Đọc chéo chín bài để phát hiện hai khối dùng chung ID hoặc keyword vô tình để lộ cả đáp án.

### Task 5 · Lượt thi, đồng hồ và ghi lịch sử một lần

**Giao diện.** `EssayExamMode = 'exam' | 'guided'`. `EssayExamAttempt { id, mode, questionIds, startedAtMs, deadlineAtMs, drafts, phase, closedAtMs?, grades }`, với `phase` là `writing | closed | saved`. `startEssayAttempt(questionIds, mode, nowMs, rng, attemptId): EssayExamAttempt`, `applyEssayEdit(attempt, questionId, value, nowMs)`, `closeEssayAttempt(attempt, nowMs)`, `computeEssayExamScore(grades): number` và `formatEssayExamScore(totalUnits): string` trong `examAttempt.ts`. `readEssayAttempt(courseId)` và `writeEssayAttempt(courseId, attempt)` lưu lượt đang làm theo khóa có phiên bản. `recordEssayExamAttempt(entry)` ghi đủ dữ liệu trong `hubStore` và trả qua lịch sử hiện có. Bản ghi thêm metadata tự luận tùy chọn gồm `questionIds`, `mode`, `gradeSource` và `totalUnits`. Dùng `paperId`, `selfWrittenPoints`, `writtenTotal` như hiện tại với bài chỉ có tự luận.

- [ ] Viết test RED có `rng` giả để duyệt được tất cả 36 cặp không thứ tự, hai ID luôn khác nhau. Từ chối ngân hàng thiếu câu hoặc trùng ID. Bắt đầu tại `t=1000` thì hạn `t=3601000`. Khi hydrate trước hạn, đồng hồ còn đúng thời gian. Khi hydrate ở hoặc sau hạn, đóng bài theo hạn ghi nhận. Sửa nháp đúng hạn bị bỏ qua và bài đã chốt giữ nguyên qua nộp lặp. Với `[800,600]`, assert `7`. Với `[201,0]`, assert `1.005` trước định dạng và `1.01` khi định dạng từ tổng nguyên `201`.
- [ ] Bổ sung test store cho `recordEssayExamAttempt`. Cùng `attemptId` ghi lặp, kể cả sau remount, chỉ có một lịch sử và một lần cộng hoạt động. Lượt mới có ID mới. Bản ghi cũ thiếu metadata tự luận vẫn đọc được. Câu trắng có grade `blank` bằng 0, lượt trắng hoàn toàn không ghi lịch sử.
- [ ] Chạy `npx vitest run src/domain/essay/examAttempt.test.ts src/platform/store/hubStore.test.ts` và kiểm tra RED. Triển khai lấy hai phần tử không hoàn lại bằng hai bước của Fisher–Yates. Khi viết và hydrate, đối chiếu `nowMs` với `deadlineAtMs`. Bản chốt dùng chính hai nháp đã lưu. ID lịch sử của bài tự luận được lấy từ lượt đã lưu, tránh sinh ID mới cho hai lần nộp cùng lượt.
- [ ] Chạy lại hai test và typecheck. Kiểm tra lượt thi và nháp luyện dùng khóa khác nhau.

### Task 6 · Màn phòng thi và lịch sử tự luận

**Giao diện.** `EssayExamArena({ courseId, study: EssayStudySpec })` dùng Task 3 để hiện phản hồi và Task 5 để lưu lượt. `ExamArenaPage` chọn component theo manifest, rồi chuyển sang thành phần đề tĩnh cũ cho các môn hiện tại. `hasEssayExam(course)` nếu cần dùng chung cho những điểm vào hiện đang dựa vào `course.exams.length`.

- [ ] Viết test RED cho `EssayExamArena`. Chọn **Thi thử**, bắt đầu, không tìm thấy gợi ý, barem hay nút chấm trước khi nộp. Reload giữ đúng cùng cặp câu và phần viết. Dùng fake timers để chờ hạn rồi xác nhận ô viết khóa và không thể thay bản đã chốt. Chọn **Luyện đề có gợi ý** có keyword trong lượt và lưu mode `guided`. Khi bốc mới mà đang viết, chỉ bỏ lượt sau khi xác nhận.
- [ ] Thêm test sau nộp. Chấm hoặc tự chấm từng câu, câu trống không gọi endpoint. `800 + 600` hiển thị `7.00/10`, nhãn `Kết hợp` khi có cả hai nguồn. Lưu hai lần và reload chỉ thấy một bản ghi. Cả hai bài trống hiện đã kết thúc nhưng không có nút lưu điểm. Giữ nháp và kết quả câu đã thành công nếu câu còn lại gặp `429`.
- [ ] Chạy `npx vitest run src/platform/pages/EssayExamArena.test.tsx` để xác nhận RED. Triển khai UI hai câu, thời gian còn lại, điểm sau khi chốt và bắt đầu lượt mới. Tái sử dụng `EssayRubricFeedback`, `requestEssayGrade` và cùng phép tính `scoreRubric`. Khi phiên bản barem thay đổi, giữ bài viết và yêu cầu chấm lại tiêu chí của phiên bản đang dùng. Lịch sử đã lưu giữ điểm cũ.
- [ ] Nối Dashboard, Home, FloatingGlassDock và Command Palette qua cấu hình manifest. Hiện **Đề bốc từ 9 câu** ở chỗ hiện nay đếm đề mẫu. Hiện nguồn điểm và mode trong lịch sử có metadata. Nhánh đề tĩnh và cách hiển thị lịch sử trước đó dùng cùng API hiện tại.
- [ ] Chạy `npx vitest run src/platform/pages/EssayExamArena.test.tsx src/platform/platformApp.test.tsx`, kỳ vọng phòng thi mới và cũ đều PASS.

### Task 7 · Kích hoạt, kiểm định Groq thật và bàn giao

- [ ] Viết test RED từ `App` với `PHI1002` là môn active thứ năm, sau `EPN1096_COURSE`. Từ Home vào môn, đi hết luồng đọc → viết → chấm mock → hoàn thành, kiểm tra hoạt động `0 → 1 → 1 → 1` qua chấm lại và reload. Từ Labs chọn một câu và xác nhận không cộng hoạt động. Từ Exam nộp, tự chấm và kiểm tra một bản ghi ở Dashboard. Giữ smoke cho ít nhất một môn có đề hỗn hợp và EPN1096 có đề tự luận.
- [ ] Chạy `npx vitest run src/curriculum/curriculumIntegrity.test.ts src/platform/platformApp.test.tsx` và kiểm tra RED do chưa đăng ký. Thêm manifest vào `registry.ts`, cập nhật inventory từ 4 thành 5 và chỉ mục file. Kỳ vọng các test App và kiểm tra nội dung PASS.
- [ ] Chạy `npm run typecheck; npx vitest run; npm run build` với kiểm tra exit code từng lệnh, rồi `git diff --check`. Xem danh sách thay đổi có đúng bản đồ file và nguồn Word được ignore. Báo riêng cảnh báo build hoặc test có thật.
- [ ] Kiểm tra Chromium `390×844` và `1440×900` sáng/tối từ Home. Ghi lại kết quả chuyển tab, bàn phím, xem nhanh, nhập tiếng Việt, reload, quá hạn và lịch sử. Kiểm tra fallback `429`, offline và hai câu thi bằng mock/dev, không phụ thuộc key thật ở các test tự động.
- [ ] Khi có key được cấu hình và được phép dùng Groq, chạy ba bài mẫu tiếng Việt của từng câu với model cấu hình. Ghi lại model, phiên bản barem và kết quả từng tiêu chí, rà các ca đủ ý, sai nghĩa và thiếu vế với đáp án kiểm định. Nếu hành vi chưa đạt, điều chỉnh barem/prompt và chạy lại các mẫu liên quan. Nếu thiếu key hoặc dịch vụ, bàn giao bằng chứng mock và ghi rằng kiểm định Groq thật còn chờ. Giữ chấm Groq trên production ở trạng thái tắt đến khi kiểm định thật và xác nhận WAF. [Groq Structured Outputs](https://console.groq.com/docs/structured-outputs) · [Vercel WAF Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)

## Handoff cho Antigravity

> Tiếp tục trong phiên STUDYHUB. Đọc `AGENTS.md`, `dir-tree.md`, spec PHI1002 và plan này. Triển khai theo Task 1–7, bắt đầu bằng Câu 5 làm mẫu. Giữ đúng 9 câu nguồn, 6 chuyên đề, đề 2/9 trong 60 phút và barem điểm theo ý. Sau mỗi task, báo test RED/GREEN và mục nào còn chờ. Cuối lượt, trả Codex trạng thái từng task, Chromium, test suite và bằng chứng kiểm định Groq thật nếu đã chạy. Để thay đổi trong working tree và chờ quyết định phát hành.
