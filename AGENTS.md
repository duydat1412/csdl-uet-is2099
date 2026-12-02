# STUDYHUB

Multi-course UET interactive learning platform (`Platform Core + Course Manifests`). Keep shared platform code in `src/platform/` and `src/components/` course-agnostic; add or activate courses exclusively through manifests in [registry.ts](src/courses/registry.ts).

## Project Handoff State

- **Active in Beta v1.8.** `IS2099` Cơ sở dữ liệu (`7` modules · `31` lessons), `MAT1052` Xác suất Thống kê (`6` modules · `27` lessons + ADHD Focus Core), `INT2210 / CS1058` Cấu trúc Dữ liệu & Giải thuật (`7` modules · `24` lessons · `4` labs · `2` written finals), `EPN1096` Vật lí đại cương 2 (`6` modules · `24` lessons · `4` labs · `2` written mock papers), and `PHI1002` Chủ nghĩa xã hội khoa học (`6` modules · `9` lessons · `1` recall lab · `2/9` random 60m essay arena with Groq/self grading & TipTap v3 rich editor). [Course registry](src/courses/registry.ts)
- **Liqui rollout.** [Task 6 QA and rollback](docs/superpowers/reports/2026-12-01-studyhub-liqui-rollout-qa.md) records the preview checks and performance budgets. Home and Dashboard load at startup. Learn, Labs, and Exam load when opened.
- **EPN1096 content or QA.** Read the [VLĐC2 spec](docs/superpowers/specs/2026-11-26-epn1096-physics2-design.md), [implementation plan](docs/superpowers/plans/2026-11-26-epn1096-physics2-plan.md), and [fix report](docs/superpowers/reports/2026-11-27-epn1096-fixbug-report.md). Slides (Ch. 1–17) and exercise scans are in `materials/Vật lí đại cương 2/`.

## Conventions & Hard-Won Gotchas

- **Verification & shell**: Run `npm run typecheck; npx vitest run; npm run build` (`npx vitest run` avoids interactive watch mode). Chain Windows PowerShell 5.1 commands with `;` instead of `&&` and avoid unescaped `$` inside double-quoted inline scripts (`@' ... '@` is safe).
- **LaTeX & JSX strings**: Keep `$` / `$$` balanced (`RichText` + KaTeX `strict: 'ignore'`); escape literal currency (`\$`). In TS string literals, double-escape commands starting with `\b`, `\t`, `\f`, `\n`, `\r`, `\v` (`\\bar`, `\\text`, `\\frac`, `\\neq`, `\\right`); in JSX pass strings as expressions (`content={'...'}`). [curriculumIntegrity.test.ts](src/curriculum/curriculumIntegrity.test.ts) rejects unescaped ASCII control characters.
- **Markdown & HTML**: Label numbered sections without trailing `.` (e.g. `Bảng 1 ·`) because isolated `2. ...` Markdown lines reset HTML `<ol>` counters to `1.`. Render `<RichText>` inside `<div>` rather than `<p>` to prevent invalid `<p><p>` nesting.
- **UI tokens & feedback**: Use `@radix-ui/react-icons` in migrated Liqui UI. Use `lucide-react` where existing components use it. Reuse [design-system.css](src/styles/design-system.css) and [liqui-theme.css](src/styles/liqui-theme.css) variables. Apply warm amber `--coach-*` for formative lesson hints and reserve `--error-*` for graded Exam Arena answers. Keep desktop 2-pane split and `<1024px` mobile tabs free of horizontal overflow.
- **Release & stage hygiene**: When bumping versions, update both `APP_VERSION` in [version.ts](src/platform/version.ts) and `<title>` in [index.html](index.html). Stage explicit code/doc paths only; keep `materials/` (including scanned `dsa2024.pdf` & `VLĐC2/File bài tập/*.pdf` — render via `fitz` to read) excluded via `.gitignore` and `.vercelignore`.

## Context Pointers

- **Locating files or mapping modules**: Read [dir-tree.md](dir-tree.md) first before scanning directories or searching paths from scratch; update [dir-tree.md](dir-tree.md) whenever adding, moving, or deleting files.
- **Course scaffolding or activation**: Inspect [course template](src/courses/_course-template/index.ts), [domain types](src/domain/types.ts), [platform types](src/platform/types.ts), and [WorkbenchHost](src/components/workbench/WorkbenchHost.tsx).
- **Lesson, example, or written rubric authoring and review**: Read [studyhub-lesson-design](.agents/skills/studyhub-lesson-design/SKILL.md) before designing or editing course content.
- **ADHD Focus Core & ReferenceDrawer**: `focusMode` (`Alt+F`), Sprint timer, Predict-Then-Reveal, and course-aware Z/t tables live in [hubStore.ts](src/platform/store/hubStore.ts), [MicroStepStream.tsx](src/components/story/MicroStepStream.tsx), and [ReferenceDrawer.tsx](src/components/layout/ReferenceDrawer.tsx).
- **100% Written Exam support**: Reuse the `mcqQuestions.length === 0` path in [ExamArenaPage.tsx](src/platform/pages/ExamArenaPage.tsx). Test self-grading, submission and Dashboard history through the real app.
- **Previous shipped cycle (`MAT1052`)**: Reference [MAT1052 spec](docs/superpowers/specs/2026-11-25-mat1052-adhd-probability-design.md) and [MAT1052 plan](docs/superpowers/plans/2026-11-25-mat1052-adhd-probability-plan.md).
