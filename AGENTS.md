# STUDYHUB

Multi-course UET interactive learning platform (`Platform Core + Course Manifests`).

## Conventions & Gotchas

- **PowerShell & verification**: Run `npx vitest run` (non-interactive; `npm test` enters watch mode) and `npm run typecheck` before wrapping up edits. Chain shell commands with `;` rather than `&&` in Windows PowerShell 5.1.
- **LaTeX math**: Keep `$` and `$$` delimiters balanced across every string (`RichText` + KaTeX `strict: 'ignore'`). Escape literal dollar signs outside math (`\$`).
- **Styling & feedback**: Use `lucide-react` icons and tokens in [design-system.css](src/styles/design-system.css) — apply warm amber `--coach-*` for formative hints and reserve `--error-*` for graded exams and runtime errors. Maintain desktop 2-pane split vs `<1024px` mobile tabs cleanly.
- **Course isolation**: Keep shared platform code in `src/platform/` and `src/components/` course-agnostic, with globally unique `lesson.id` and `step.id` across `ALL_COURSES`.
- **Stage hygiene**: Stage explicit code and doc paths; raw lecture PDFs and archives live in `materials/` and stay excluded via `.gitignore` and `.vercelignore`.

## Context Pointers

- **Course scaffolding or activation** (`_course-template` / `registry`): Read [course template](src/courses/_course-template/index.ts) and register manifests in [course registry](src/courses/registry.ts).
- **Curriculum or math edits**: Run [curriculum integrity tests](src/curriculum/curriculumIntegrity.test.ts) (`IS2099` expects `7` modules · `31` lessons).
- **MAT1052 & ADHD Focus Core**: Read the [design spec](docs/superpowers/specs/2026-11-25-mat1052-adhd-probability-design.md) and [implementation plan](docs/superpowers/plans/2026-11-25-mat1052-adhd-probability-plan.md).
