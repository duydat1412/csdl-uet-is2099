# STUDYHUB Directory Tree

> Fast path index for agents. Consult this file before running broad directory scans or searches, and update it whenever files are created, moved, or deleted (`node_modules/`, `.git/`, `dist/`, `.vite/` omitted).

## 1. Root & Tooling
- `AGENTS.md` — Onboarding state, non-obvious conventions, gotchas, and context pointers.
- `dir-tree.md` — This file index.
- `.agents/skills/studyhub-lesson-design/SKILL.md` — Repo skill for lesson design, source/answer verification and written rubrics.
- `index.html` — HTML shell, `/branding/studyhub-favicon.png` icon, & page `<title>` version badge (`Beta v1.8.1`).
- `package.json`, `tsconfig.json`, `vite.config.ts` — Scripts, TypeScript (`src/`, `server/`, `api/`), Vite/Vitest config & local `/api/grade-essay` dev middleware.
- `components.json` — shadcn CLI paths and Liqui UI, Skiper UI, VengeanceUI registries.
- `.gitignore`, `.vercelignore` — Keep `materials/` binaries out of git & Vercel builds.
- `api/grade-essay.ts` — Vercel Serverless Node Function delegating to `server/essay/gradeEssay.ts`.
- `public/branding/` — `studyhub-logo.webp` (desktop wordmark) and `studyhub-favicon.png` (compact narrow/favicon mark).
- `public/assets/cnxhkh/` — `q1-b1.jpg`..`q2-b3.jpg` (7 AI Dual-Coding ADHD mnemonic illustrations).
- `scripts/liqui-smoke.py` — Chromium Playwright checks (`--mode baseline|fixtures|shell-smoke|dashboard-smoke|learn-smoke|prod-check`).
- `scripts/liqui-task5-smoke.py` — Chromium Playwright regression smoke gate for Task 5 Labs & Exam Arena.
- `server/essay/` — `gradeEssay.ts` (+ `.test.ts`), `groq.ts` (Groq Chat Completions Structured Outputs adapter).

## 2. Platform Core (`src/platform/`, `src/store/`, `src/styles/`)
- `src/App.tsx` — Root shell, global shortcuts (`Ctrl/Cmd+K`, `Alt+1..5`, `Alt+F`), Focus Tunnel, and lazy Learn/Labs/Exam routes.
- `src/main.tsx`, `src/testSetup.ts`, `src/vite-env.d.ts`
- `src/styles/design-system.css` — Light/Dark glass tokens, `--coach-*` (formative), `--error-*` (exam/runtime).
- `src/styles/liqui-theme.css` — Liqui `--lq-*` token mappings, portal styling, reduced-transparency/motion fallbacks.
- `src/styles/home-landing.css` — Home hero and workspace preview, responsive layout and ambient motion.
- `src/styles/home-catalog.css` — Landing catalog, light/dark palettes and responsive course covers.
- `src/styles/glin-decor.css` — Tailwind v4 `aurora-shift` keyframes & mobile/reduced-mode rules for GlinUI decor.
- `src/platform/types.ts` — `HubRouteId`, `LabToolDescriptor`, `ExamPaperSpec`, `ReferenceTabSpec`, `CourseManifest`, `hasEssayExam`.
- `src/platform/version.ts` — `APP_VERSION` (`Beta v1.8.1`) & `CHANGELOG_ENTRIES`.
- `src/platform/essay/` — `gradeEssayClient.ts`, `practiceDraft.ts`, `examAttemptStorage.ts`.
- `src/platform/store/hubStore.ts` (+ `hubStore.test.ts`) — Multi-course active route, streak, 56d heatmap, `focusMode`, `recordEssayExamAttempt`.
- `src/store/progressStore.ts` (+ `progressStore.test.ts`) — Lesson/step completion, answers, theme mode.
- `src/platform/pages/`
  - `HomePage.tsx` — Editorial landing page and platform overview.
  - `HomeCourseCatalog.tsx` — Manifest-driven course catalog.
  - `DashboardPage.tsx` — Single-Next-Action spotlight, streak KPIs, 56d heatmap, exam history.
  - `CourseProgressTabs.tsx` — Local Dashboard Liqui Tabs for per-course chapter progress with height reservation.
  - `LearnPage.tsx` — Split workspace host syncing lesson steps, `EssayRecallWorkspace`, and `ReferenceDrawer`.
  - `LabsPage.tsx` — Free-play workbench selector (`course.labs`, incl. `essay-recall`).
  - `ExamArenaPage.tsx` — Timed 90m MCQ + Written rubric grader & delegation to `EssayExamArena`.
  - `EssayExamArena.tsx` (+ `.test.tsx`) — Random 2/9 60m essay arena (`exam` / `guided`), Groq + self-grading, one-time save.
  - `LabsAndExamLiqui.test.tsx` — Task 5 Liqui regression tests for Labs, Static Exam, and Essay Exam.
- `src/platform/ui/` — `ChangelogModal.tsx`, `CommandPalette.tsx`, `LiquiAppShell.tsx` (`liqui-shell.css`), `LiquiFixturesPage.tsx` (dev fixture `?liqui-fixtures=1`), `SceneTransition.tsx`.
- `src/platform/platformApp.test.tsx` — End-to-end shell, Focus Mode, ReferenceDrawer, Labs & Exam integration tests.

## 3. Shared UI Components (`src/components/`)
- `src/components/common/` — `MathFormula.tsx` (+ `.test.tsx`), `RichText.tsx` (Markdown + KaTeX `strict: 'ignore'`), `Surface.tsx` (flat readable panel).
- `src/components/ui/liqui/` — 22 official Liqui registry modules + `lens.tsx` + `foundations.test.tsx` + `LICENSE` (MIT) + `README.md` (`@liqui-design/glass@0.8.0`).
- `src/components/ui/glin/` — `aurora-background.tsx`, `dot-pattern.tsx`, `blur-fade.tsx`, `LICENSE`, `README.md` (`glinui@62134ef`).
- `src/components/ui/skiper-ui/skiper40.tsx` — Skiper UI CssLink variants for Vite. [Skiper UI source](https://skiper-ui.com/v1/skiper40)
- `src/components/ui/vengeance-ui/` — `animated-button.tsx` uses STUDYHUB theme tokens and Motion. `LICENSE` preserves the upstream MIT notice. [VengeanceUI source](https://github.com/Ashutoshx7/VengeanceUI)
- `src/lib/utils.ts` — `cn` merges conditional Tailwind classes for registry components.
- `src/components/layout/`
  - `TopStudyBar.tsx` — Lesson switcher, step dots, 15:00 Sprint timer, `Tập trung` toggle, theme pills.
  - `SplitStudyWorkspace.tsx` — Desktop 45/55 split & `<1024px` mobile tabs.
  - `ReferenceDrawer.tsx` (+ `.test.tsx`) — Course-aware formula sheet & manifest `referenceTabs` (`IS2099` 4 tabs; `MAT1052` formulas + $Z/t$ tables; `INT2210` formulas + Big-O table).
- `src/components/story/` — `ConceptCallout.tsx`, `InlineQuizCheck.tsx`, `MicroStepStream.tsx` (collapsed steps + Predict-Then-Reveal), `WorkedExampleCard.tsx`.
- `src/components/workbench/`
  - `WorkbenchHost.tsx` — Dispatches step challenges, prediction gates & exploratory panels to domain workbenches.
  - `NumericStepChallenger.tsx` — Tolerance numeric grader with trap-based `--coach-*` feedback.
  - `DsaTraceChallenger.tsx` — Sequence / shortest-path trace grader for DSA steps.
  - `DsaPlayback.tsx`, `DsaWorkbenchPanel.tsx` — Shared DSA step playback controls & panel switcher.
  - *IS2099 workbenches*: `AlgebraPlayground.tsx`, `AnomalyWorkbench.tsx`, `ERDiagramCanvas.tsx`, `NormalizationWorkbench.tsx`, `RelationTableView.tsx`, `SQLWorkbench.tsx`, `SchemaMapperWorkbench.tsx`.
  - *MAT1052 workbenches*: `DescriptiveStatsWorkbench.tsx`, `BayesExplorerWorkbench.tsx`, `DistributionSimulatorWorkbench.tsx`, `InferenceCIWorkbench.tsx`.
  - *INT2210 workbenches*: `DsaLinearWorkbench.tsx`, `DsaSortHeapWorkbench.tsx`, `DsaTreeHashWorkbench.tsx`, `DsaGraphWorkbench.tsx`.
  - *EPN1096 workbenches*: `PhysicsNumericInput.tsx`, `PhysicsWorkbenchPanel.tsx` (dispatcher), `PhysicsElectrostaticsWorkbench.tsx`, `PhysicsCircuitsWorkbench.tsx`, `PhysicsElectromagnetismWorkbench.tsx`, `PhysicsOpticsWorkbench.tsx`.
  - *Essay / PHI1002 workbenches*: `RichEssayEditor.tsx` (+ `.test.tsx`), `EssayRecallWorkspace.tsx` (+ `.test.tsx`), `EssayRubricFeedback.tsx`.
  - `workbench.test.tsx` — Unit & interaction tests for workbenches, DSA playback, Physics dispatch, and challengers.

## 4. Pure Domain Engines (`src/domain/`)
- `src/domain/types.ts` — Core schema, workbench, challenge (`Quiz`, `NumericStep`, `SequenceTrace`, DB challenges), lesson/module types.
- `src/domain/algebra/` — `ast.ts`, `tokenizer.ts`, `parser.ts`, `evaluator.ts`, `latexFormatter.ts`, `algebraEngine.test.ts`.
- `src/domain/anomaly/` — `anomalyEngine.ts` (+ `.test.ts`).
- `src/domain/datasets/` — `uetDatasets.ts` (+ `.test.ts`), `uetERDiagrams.ts`.
- `src/domain/dsa/` — `types.ts`, `traceChallenge.ts` (+ `.test.ts`), `linearComplexityEngine.ts`, `sortingHeapEngine.ts`, `treeHashEngine.ts`, `graphEngine.ts`, `dsaEngines.test.ts`.
- `src/domain/er/` — `erMappingEngine.ts` (+ `.test.ts`).
- `src/domain/essay/` — `types.ts`, `rubric.ts` (+ `.test.ts`), `examAttempt.ts` (+ `.test.ts`).
- `src/domain/fd/` — `fdEngine.ts` (+ `.test.ts`).
- `src/domain/physics/` — `types.ts`, `electrostatics.ts`, `circuits.ts`, `electromagnetism.ts`, `optics.ts`, `physicsSolvers.test.ts`.
- `src/domain/sql/` — `sqlEngine.ts` (+ `.test.ts`).
- `src/domain/stats/` — `descriptiveEngine.ts`, `bayesEngine.ts`, `distributionEngine.ts`, `statsEngines.test.ts`.

## 5. Courses & Curricula (`src/courses/`, `src/curriculum/`)
- `src/courses/registry.ts` — `ALL_COURSES` master registry & `findCourseById`.
- `src/courses/_course-template/index.ts` — Developer scaffolding, including `COURSE_TEMPLATE_MANIFEST` and legacy preview manifests.
- `src/courses/is2099-database/` — `index.ts`, `exams.ts` (imports 7 modules from `src/curriculum/`).
  - `src/curriculum/` — `index.ts`, `module1-intro.ts` .. `module7-sql.ts`, `curriculumIntegrity.test.ts` (guards `IS2099` `7` mod/`31` lessons, `MAT1052` `6` mod/`27` lessons, `INT2210` `7` mod/`24` lessons, `EPN1096` `6` mod/`24` lessons, `CNXHKH` `6` mod/`9` lessons, KaTeX & control-char checks).
- `src/courses/mat1052-probability/` — `index.ts`, `exams.ts` (`DE01`, `DE02`), `module1-data-eda.ts` .. `module6-causal-modeling.ts`.
- `src/courses/int2210-dsa/` — `index.ts`, `presets.ts`, `references.ts`, `exams.ts` (`INT2210-DE01`, `INT2210-DE02`), `module1-analysis-union-find.ts` .. `module7-graphs.ts`.
- `src/courses/epn1096-physics2/` — `index.ts`, `presets.ts`, `references.ts`, `exams.ts` (`EPN1096-DE01`, `EPN1096-DE02`), `module1-electrostatics.ts` .. `module6-modern-physics.ts`.
- `src/courses/cnxhkh/` — `index.ts`, `questions.ts` (+ `.test.ts`), `gradingFixtures.ts` (`cnxhkh-q01`..`cnxhkh-q09` · 6 topics · 27 verification fixtures).

## 6. Architecture Specs, Implementation Plans & QA Reports (`docs/superpowers/`)
- `docs/superpowers/specs/`
  - `2026-11-18-db-interactive-learning-design.md` (`IS2099` MVP)
  - `2026-11-18-studyhub-beta-v1-multi-course-design.md` (`STUDYHUB` Platform)
  - `2026-11-25-mat1052-adhd-probability-design.md` (`MAT1052` + ADHD Focus Core)
  - `2026-11-26-int2210-dsa-design.md` (`INT2210 / CS1058` DSA Circle 1 — spec locked)
  - `2026-11-26-epn1096-physics2-design.md` (`EPN1096` Physics II · Ch. 1–17, solver and written assessment design)
  - `2026-11-30-phi1002-cnxhkh-design.md` (`PHI1002` 9-question recall, Groq rubric and randomized essay exam)
  - `2026-12-01-studyhub-liqui-rollout-design.md` (Liqui component and motion decisions across all five scenes)
- `docs/superpowers/plans/`
  - `2026-11-18-db-interactive-learning-mvp.md`
  - `2026-11-18-studyhub-beta-v1-multi-course-plan.md`
  - `2026-11-25-mat1052-adhd-probability-plan.md`
  - `2026-11-26-int2210-dsa-plan.md` (`INT2210 / CS1058` DSA implementation through Beta v1.5)
  - `2026-11-26-epn1096-physics2-plan.md` (`EPN1096` implementation through Beta v1.6, with Antigravity handoff)
  - `2026-11-30-phi1002-cnxhkh-plan.md` (`PHI1002` implementation, verification and Antigravity handoff)
  - `2026-12-01-studyhub-liqui-rollout-plan.md` (staged Liqui rollout, QA gates and Antigravity handoff)
- `docs/superpowers/reports/`
  - `2026-11-27-epn1096-fixbug-report.md` (`EPN1096` bug repro steps and fix verification)
  - `2026-12-01-studyhub-liqui-rollout-qa.md` (Task 6 browser matrix, storage rollback and performance)

## 7. Local Course Materials (`materials/` — untracked / ignored)
- `materials/README.md` — Material organization notes.
- `materials/Database/` — `C1.pdf` .. `C4_1.pdf`.
- `materials/Xác suất thống kê/` — `De_cuong_hoc_phan_MAT1052.pdf`, `Tuan0..15.pdf`, `kristen_gilbert_reconstructed.csv`, `Filebaitap/` (`Tuan1..15`, `Bai_giai_vo_Tuan1_5/`).
- `materials/DSA/` — Sedgewick slides `13..44` + `list.pdf` + `33Z_AVLTrees.ppt`, textbooks, `DSA-sources.json`, real finals `DSA_FINAL_2022.pdf`, `DSA_FINAL_2023.pdf`, `DSA_FINAL_2024.pdf`, `DSA_final_2025.pdf`, `dsa2024.pdf` (scanned).
- `materials/Vật lí đại cương 2/` — `Tuan 01..14` lecture PDFs (Ch. 1–17) + `File bài tập/` (10 scanned PDFs).
- `materials/CNXHKH/` — `Copy of ÔN TẬP HỌC KÌ CNXHKH.docx` (9 source review prompts).
