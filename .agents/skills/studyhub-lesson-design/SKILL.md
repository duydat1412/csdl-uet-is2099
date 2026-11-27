---
name: studyhub-lesson-design
description: Use when designing, authoring, revising, or reviewing a STUDYHUB lesson, worked example, interactive practice step, written exam, or scoring rubric.
---

# StudyHub Lesson Design

Read `AGENTS.md`, `dir-tree.md` and the approved course spec. Read the module and workbench interfaces when authoring TypeScript. This skill applies to both a lesson blueprint and its implementation.

## 1. Establish the source and the objective

- Record the actual filename, printed exercise identifier if present, and one-based PDF page. Render scanned pages that supply values, figures, signs or an answer. A filename or OCR alone is insufficient for those details.
- Classify each example or question as transcribed, adapted, or original. Give adapted and original questions their own answer key. Use the source's verified coverage when making claims about an exam.
- Give each lesson one observable objective. Map the objective to a worked example, a practice action and the evidence that the learner met it. Use the approved course's lesson count and step criteria.

## 2. Design the learner sequence

| Step | What to specify |
| --- | --- |
| Vấn đề or Khám phá | A short concrete problem and one prediction or observation. If prediction is required for playback, pair `predictionPrompt` with `revealAfterPrediction` on the same panel. |
| Lý thuyết UET | Define symbols, sign/ordering conventions and when the method applies. Show one worked example with intermediate reasoning, the final answer, and a check that explains why it is plausible. |
| Thực hành | Give a new input with a clear instruction. State the answer unit or trace format, the required precision, and feedback for at least one plausible mistake. Match the step's panel, preset and challenge to the task. |

Follow the spec when it combines these roles into fewer stops. Each authored step needs a distinct learner action or decision. Keep IDs stable on revision and give new steps IDs under their lesson namespace. A concept-only step may use the neutral workbench state. Check that a numeric challenge without a panel stays standalone and doesn't open a lab from another course.

## 3. Make the answer independently checkable

Keep one record per graded example or subpart with `source/original`, `input + convention`, `reference calculation`, `expected value or accepted alternatives` and `visible rubric`. Recalculate from the stated input independently of the engine. Then compare the exact preset with the engine, the displayed solution and the challenge. For rounded results state the precision and test a correctly rounded value and a near miss. Show SI conversion, signs, or indexing where they change the result. For a trace, either state the deterministic step convention or grade any solution that satisfies the problem.

For a written exam, assign separate selectable subparts for separate rubric points. Check that the essay's question, solution, rubric and sum agree. A barem that awards partial credit must let the student actually select that credit. Review source/engine disagreements before using either as the answer key.

## 4. Verify at the real entry point

- **Blueprint handoff:** List coverage by lesson ID, exact inputs and expected results for fixtures, and the tests to add. Mark browser/build checks as pending until implementation exists.
- **Authored content:** Run curriculum checks over IDs, lesson coverage, math delimiters, control characters, challenges, sources and exam totals. Derive representative tests from the independently checked record. A passing schema test cannot validate the answer.
- **Integrated feature:** Enter from the real `App` and test the relevant learning pane, answer, reload, and history. If completion is in scope, measure a new completion followed by resubmission and reload as `0 → 1 → 1 → 1` with the real progress callback. Verify browser layout and math on desktop and mobile. For workbenches, test invalid/boundary inputs and confirm the labeled output matches the actual terminal state.
- Enter course details through the manifest and registry. Use course-neutral components, `RichText` and the repo's LaTeX conventions, `--coach-*` in lessons and `--error-*` for graded exams. Keep course-source binaries outside Git and deployment.

Close with the files reviewed, reproducible observations, checks run, and anything still unchecked. An agent's reported test count is evidence about its run. Base a release claim on fresh checks of the candidate being shipped.
