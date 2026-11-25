# STUDYHUB

Multi-course UET interactive learning platform (`Platform Core + Course Manifests`). React 19, TypeScript, Vite, Tailwind CSS 4, KaTeX, Konsta UI v5, Vitest.

## Non-Obvious Conventions

- **LaTeX math**: Keep `$` and `$$` delimiters balanced in every string (`RichText` + KaTeX `strict: 'ignore'`). Write literal currency/tokens outside math or escaped (`\$`). Run `curriculumIntegrity.test.ts` to enforce balance across all lessons, hints, and exams.
- **UI icons & styling**: Use `lucide-react` icons and CSS custom properties from [design-system.css](src/styles/design-system.css) (`--coach-*` warm amber for formative learning hints; reserve `--error-*` for graded exam feedback and runtime errors). Preserve desktop 2-pane split vs `<1024px` mobile tabs with zero horizontal overflow.
- **Course isolation**: Keep shared platform code in `src/platform/` and `src/components/` course-agnostic. Read `IS2099` guardrails in `src/curriculum/curriculumIntegrity.test.ts` (`7 modules · 31 lessons`) before modifying legacy `IS2099` modules; keep `lesson.id` and `step.id` globally unique across `ALL_COURSES`.
- **Workspace hygiene**: Lecture PDFs and raw exercises live under `materials/` (excluded by `.gitignore` and `.vercelignore`). Stage code and docs intentionally without sweeping PDFs into git.
- **Verification**: Run `npx vitest run` (non-interactive) and `npm run typecheck` before claiming any change complete. On Windows PowerShell here, chain commands with `;` rather than `&&`.

## Context Pointers

- **Adding or activating a course**: Copy patterns from [src/courses/_course-template/index.ts](src/courses/_course-template/index.ts) and register manifests in [src/courses/registry.ts](src/courses/registry.ts).
- **MAT1052 Probability & ADHD Focus Core work**: Read the design spec ([spec](docs/superpowers/specs/2026-11-25-mat1052-adhd-probability-design.md)) and implementation plan ([plan](docs/superpowers/plans/2026-11-25-mat1052-adhd-probability-plan.md)).
