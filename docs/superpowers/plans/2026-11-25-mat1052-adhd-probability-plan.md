# MAT1052 Probability & ADHD Focus Core Implementation Plan

> **For agentic workers:** REQUIRED SUBAGENT-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver the complete **UET · MAT1052 (Xác suất Thống kê)** interactive course (6 modules · 27 micro-stepped lessons aligned 100% to `Tuan0.pdf`–`Tuan15.pdf` + `Filebaitap/` and CLO weights, 4 interactive math workbenches backed by 3 pure TypeScript statistical engines, 2 full 90-minute final exam papers) together with a shared **ADHD Focus Core** (Focus Tunnel Mode `Alt+F`, collapsed completed steps, Predict-Then-Reveal prompts, Gentle Amber/Slate error coaching, Single-Next-Action Spotlight + 15-minute sprint timer, and course-aware `ReferenceDrawer` with Normal/Student-$t$ critical tables) in `STUDYHUB Beta v1.4`.

**Architecture:** Extend `src/platform/` cleanly so course manifests drive both the ADHD Focus workspace and `ReferenceDrawer` without duplicating IS2099 logic. Build pure TypeScript engines in `src/domain/stats/` first via TDD (`statsEngines.test.ts`), expose them through 4 KaTeX + Tailwind SVG workbenches + `NumericStepChallenger` (`tolerance` + `commonMistakeHint`), author 6 curriculum modules (`src/courses/mat1052-probability/module1..6.ts`) + 2 exams (`exams.ts`) extracted from verified UET lecture slides/exercises, register `MAT1052_COURSE` in `src/courses/registry.ts`, verify 100% via `vitest`, `tsc --noEmit`, `vite build`, and live headless Chromium inspection, then push to `main` for Vercel production deploy.

**Tech Stack:** React 19, TypeScript 5, Vite 6, Tailwind CSS 4, KaTeX 0.16 (`strict: 'ignore'`), Lucide Icons (`lucide-react`), Vitest 3 + Testing Library.

**Design Spec:** [2026-11-25-mat1052-adhd-probability-design.md](../../specs/2026-11-25-mat1052-adhd-probability-design.md)

---

## File Structure Map

### Modified Platform & Shared Files
- `src/domain/types.ts` — Add `NumericStepChallenge`, extend `WorkbenchChallenge` and `WorkbenchPanelConfig['kind']`, add `predictionPrompt` to `MicroStepSpec`, add `StatsEngineRef`.
- `src/platform/types.ts` — Extend `LabToolDescriptor['engineKind']` with `'stats-descriptive' | 'stats-bayes' | 'stats-distribution' | 'stats-inference'`.
- `src/platform/store/hubStore.ts` — Persist `focusMode: boolean` in `HUB_STORAGE_KEY` (`studyhub_global_v2`) + expose `toggleFocusMode` / `setFocusMode`.
- `src/styles/design-system.css` — Add `--coach-bg`, `--coach-text`, `--coach-border` calm amber/slate coaching tokens for Light & Dark themes.
- `src/App.tsx` — Bind `Alt+F` Focus Tunnel shortcut, hide `FloatingGlassDock` when `hubState.focusMode && hubState.activeRoute === 'learn'`.
- `src/components/layout/TopStudyBar.tsx` — Add Focus Mode toggle button (`Alt+F`) and optional 15:00 Focus Sprint timer pill (`Play`/`Pause`/`Reset`, subtle progress ring).
- `src/components/story/InlineQuizCheck.tsx` — Render Gentle Amber/Slate coaching callout (`--coach-bg`) on wrong choice with subtle micro-shake/fade instead of punitive alarm red.
- `src/components/story/MicroStepStream.tsx` — Support: (a) collapsed one-line green summary for completed steps when `focusMode` is active (with "Mở lại bước này" toggle), (b) Predict-Then-Reveal gate card (`step.predictionPrompt`) before challenge unlock, (c) render `NumericStepChallenger` guidance / hints when `step.challenge?.type === 'stats-numeric'`, (d) single crisp Next Step button at bottom.
- `src/components/layout/ReferenceDrawer.tsx` — Make course-aware: keep 4 `IS2099` tabs intact when `course.id === 'is2099'`; when `course.formulaSections` exists for other active courses (`mat1052`), render collapsible KaTeX `formulaSections` + interactive UET $Z / t_{\alpha/2}$ critical-value lookup table.
- `src/platform/pages/DashboardPage.tsx` — Add top **Single-Next-Action Spotlight** banner ("Bước tiếp theo ngay bây giờ — ~5–15 phút") directly launching the active step/lesson.
- `src/platform/pages/HomePage.tsx` — Point footer `MAT1052 · Xác suất Thống kê` button directly to `handleLaunchCourse('mat1052', 'learn')`.
- `src/platform/pages/LabsPage.tsx` — Route `'stats-descriptive' | 'stats-bayes' | 'stats-distribution' | 'stats-inference'` to the 4 new visual workbenches.
- `src/components/workbench/WorkbenchHost.tsx` — Dispatch `stats-numeric` + `'stats-*'` `panel.kind` to the 4 stats workbenches and `NumericStepChallenger` (`onSolved` / `onSaveAnswer`).
- `src/courses/_course-template/index.ts` — Remove duplicate `MAT1052_PREVIEW_COURSE` once real `MAT1052_COURSE` ships (or keep only `INT2210_PREVIEW_COURSE` + `COURSE_TEMPLATE_MANIFEST`).
- `src/courses/registry.ts` — Import and register `MAT1052_COURSE` (`status: 'active'`) in `ALL_COURSES`.
- `src/platform/version.ts` — Bump `APP_VERSION` to `'Beta v1.4'` and prepend release notes covering `MAT1052` + ADHD Focus Core.

### New Stats Domain Engines & Tests
- `src/domain/stats/descriptiveEngine.ts` — Pure math for sample/population mean, median, quartiles ($Q_1, Q_3, IQR$), Tukey fences (`1.5 * IQR` outliers), sample variance ($s^2$), SD ($s$), $z$-scores, Pearson $r$, OLS slope $b_1$, intercept $b_0$, $R^2$, residuals, plus Simpson's paradox 2x2 aggregated vs stratified group aggregator.
- `src/domain/stats/bayesEngine.ts` — Exact Bayes theorem solver, Total Probability $P(B) = \sum P(H_i)P(B|H_i)$, 2x2 diagnostic testing confusion table ($TP, FP, FN, TN$ for base population $N$), PPV / NPV, Natural Frequency formatter, and sequential Bayesian updater (Prior $\to$ Test 1 $\to$ Test 2).
- `src/domain/stats/distributionEngine.ts` — Exact PMF/CDF/mean/variance for Binomial($n, p$), Geometric($p$), Poisson($\lambda$); Standard Normal $\Phi(z)$ (rational erf approximation accurate to $<10^{-7}$), Inverse Normal $z_p$ (Acklam approximation), Normal interval $P(a \le X \le b)$, CLT sampling distribution $SE = \sigma/\sqrt{n}$, Student-$t$ PDF/CDF/critical value lookup/table ($df \in \{1..30, 40, 60, \infty\}$), One-sample $Z$ / $t$ CI & test statistic + two-sided/one-sided $p$-value, Paired/Two-sample Welch $t$-statistic, and $\chi^2$ goodness-of-fit & independence statistic ($df$, $p$-value via regularized incomplete gamma).
- `src/domain/stats/statsEngines.test.ts` — Comprehensive Vitest unit test suite covering all 3 engines + edge cases (`n=1`, `IQR=0`, `p=0`, `p=1`, normal symmetry $\Phi(-z)=1-\Phi(z)$, Bayes Kristen Gilbert / medical PPV check, Student-$t$ $df \to \infty$ approaching $Z$).

### New Interactive Workbenches
- `src/components/workbench/NumericStepChallenger.tsx` — Reusable exam-ready numeric input card with tolerance checking, multi-stage hints, and **Gentle Amber Coaching** (`commonMistakeHint` triggered by mistake patterns like forgetting $(n-1)$, confusing $\sigma$ vs $\sigma/\sqrt{n}$, or $1 - P$).
- `src/components/workbench/DescriptiveStatsWorkbench.tsx` — SVG Dotplot + Boxplot + Tukey outlier points + interactive scatter + OLS regression line + draggable point / outlier toggle + Simpson's Paradox toggle (`Lịch sử UC Berkeley` / `Điểm thi`).
- `src/components/workbench/BayesExplorerWorkbench.tsx` — Probability Tree + Eikosogram / 1,000-person Natural Frequency Icon Array (`10x10` scaled blocks) + sliders for Prior $P(H)$, Sensitivity $P(+|H)$, False Positive Rate $P(+|\neg H)$ + Sequential 2nd-test update.
- `src/components/workbench/DistributionSimulatorWorkbench.tsx` — Mode tabs (`Binomial` / `Geometric` / `Poisson` / `Normal` / `CLT Sampling`), live SVG PMF/PDF curve with shaded tail probability $P(a \le X \le b)$ & $z$-threshold markers, plus interactive **"Gieo $K$ mẫu ($n$)"** CLT convergence visualizer showing how $\bar{X}$ narrows to $\sigma/\sqrt{n}$.
- `src/components/workbench/InferenceCIWorkbench.tsx` — 4-mode interactive lab (`CI & Margin of Error` with 25-sample coverage simulation vs $\mu$; `One-Mean Z/t Test` with critical zone & $p$-value tail shading; `Power & Type I/II ($\alpha, \beta$)` dual-curve visualizer; `$\chi^2$ Goodness-of-Fit & 2x2`).

### New `MAT1052` Course Package
- `src/courses/mat1052-probability/index.ts` — `MAT1052_COURSE` manifest (`id: 'mat1052'`, `status: 'active'`, CLO-tagged `formulaSections`, 4 `labs`, `MAT1052` exams, 6 modules).
- `src/courses/mat1052-probability/module1-data-eda.ts` — Chặng 1 (4 bài): Taxonomy dữ liệu & Câu hỏi (Tuần 1), Phân bố · Trung tâm · Độ phân tán & Boxplot (Tuần 2), Điểm chuẩn $z$ & Nghịch lý Simpson (Tuần 3), Tương quan & Hồi quy bình phương tối thiểu (Tuần 4).
- `src/courses/mat1052-probability/module2-probability-bayes.ts` — Chặng 2 (4 bài): Tiên đề & Quy tắc xác suất (Tuần 5), Xác suất có điều kiện & Độc lập (Tuần 5), Xác suất toàn phần & Cây Bayes (Tuần 5), Tần suất tự nhiên & Suy luận chẩn đoán y khoa/pháp y (Tuần 5).
- `src/courses/mat1052-probability/module3-random-vars-clt.ts` — Chặng 3 (5 bài): Biến ngẫu nhiên rời rạc & Kỳ vọng/Phương sai (Tuần 6–7), Phân phối Bernoulli · Nhị thức · Hình học (Tuần 6), Phân phối Poisson (Tuần 6), Phân phối Chuẩn $N(\mu,\sigma^2)$ & Chuẩn hóa $Z$ (Tuần 7), Luật số lớn (LLN) & Định lý Giới hạn Trung tâm (CLT) (Tuần 7).
- `src/courses/mat1052-probability/module4-estimation-bootstrap.ts` — Chặng 4 (4 bài): Phân phối lấy mẫu & Sai số chuẩn $SE$ (Tuần 9), Khoảng tin cậy cho Trung bình & Tỷ lệ ($Z$ & $t$) (Tuần 9), Cỡ mẫu tối thiểu & Sai số biên $ME$ (Tuần 9), Lấy mẫu lại Bootstrap & So sánh với công thức giải tích (Tuần 10).
- `src/courses/mat1052-probability/module5-hypothesis-testing.ts` — Chặng 5 (6 bài): Tư duy Kiểm định giả thuyết · $H_0/H_a$ & $p$-value (Tuần 10), Sai lầm Loại I ($\alpha$), Loại II ($\beta$) & Lực kiểm định Power (Tuần 10), Kiểm định một trung bình ($t$-test) (Tuần 11), So sánh 2 trung bình: Độc lập vs Ghép cặp (Tuần 11), Kiểm định $\chi^2$ Phù hợp & Độc lập (Tuần 11), Quy trình trình bày Tự luận Chuẩn chấm điểm UET (Tuần 10–11 tổng hợp).
- `src/courses/mat1052-probability/module6-causal-modeling.ts` — Chặng 6 (4 bài): Quan hệ nhân quả vs Tương quan · Biến nhiễu & DAGs (Tuần 12), Thiết kế thí nghiệm ngẫu nhiên · Blocking & Blinding (Tuần 13), Chẩn đoán phần dư & Hồi quy đa biến ($R^2_{adj}$) (Tuần 14), Quá khớp (Overfitting) · Train/Test/CV & Phân loại Logistic (Tuần 15).
- `src/courses/mat1052-probability/exams.ts` — 2 Đề thi Cuối kỳ chuẩn UET 90 phút (`MAT1052-DE01`, `MAT1052-DE02`), mỗi đề gồm **12 câu Trắc nghiệm** phủ đủ 4 CLO (`CLO1 20%`, `CLO2 20%`, `CLO3 40%`, `CLO4 20%`) + **3 bài Tự luận chia ý nhỏ** kèm barem chấm điểm chi tiết từng 0.25đ và lời giải KaTeX đầy đủ.

### Test Files
- `src/domain/stats/statsEngines.test.ts` — Pure math verification (`describe`, `it`, `expect`).
- `src/curriculum/curriculumIntegrity.test.ts` — Extend to verify **both** `IS2099` (`7 modules · 31 lessons`) and `MAT1052` (`6 modules · 27 lessons`, balanced KaTeX delimiters, unique IDs, valid numeric tolerances & exam rubric point totals).
- `src/components/workbench/workbench.test.tsx` — Render & interaction tests for the 4 new workbenches + `NumericStepChallenger`.
- `src/platform/platformApp.test.tsx` — Multi-course switch (`IS2099` $\leftrightarrow$ `MAT1052`), `focusMode` `Alt+F`, Sprint timer, `ReferenceDrawer` tabs for `MAT1052`, Exam Arena rubric scoring on `MAT1052-DE01`.

---

## Phase A — Shared Type Extensions & ADHD Focus Core

### Task 1: Extend Shared Domain, Platform & HubStore Types + Design Tokens

**Files:**
- Modify: `src/domain/types.ts` (around L245–305)
- Modify: `src/platform/types.ts` (around L5–13)
- Modify: `src/platform/store/hubStore.ts` (around L28–45, L145–190, L259–284)
- Modify: `src/styles/design-system.css` (around L44–56, L92–104)

- [ ] **Step 1: Add `NumericStepChallenge`, `predictionPrompt`, and `'stats-*'` kinds to `src/domain/types.ts`**

Add to `src/domain/types.ts` right before `export type WorkbenchChallenge =`:

```ts
export interface NumericStepChallenge {
  type: 'stats-numeric';
  prompt: string;
  targetValue: number;
  tolerance: number;
  unitLabel?: string;
  precision?: number;
  solutionLatex: string;
  solutionSummary: string;
  commonMistakeHints?: Array<{
    wrongValue: number;
    tolerance?: number;
    coachMessage: string;
  }>;
  hints: string[];
}
```

Update `WorkbenchChallenge`, `WorkbenchPanelConfig`, and `MicroStepSpec` in `src/domain/types.ts`:

```ts
export type WorkbenchChallenge =
  | QuizChallenge
  | AnomalySimChallenge
  | MappingChallenge
  | ClosureChallenge
  | NormalizationChallenge
  | RelAlgChallenge
  | SQLChallenge
  | NumericStepChallenge;

export interface WorkbenchPanelConfig {
  kind:
    | 'anomaly-sim'
    | 'er-diagram'
    | 'schema-mapper'
    | 'normalization'
    | 'rel-algebra'
    | 'sql-sandbox'
    | 'stats-descriptive'
    | 'stats-bayes'
    | 'stats-distribution'
    | 'stats-inference';
  title: string;
  caption?: string;
  datasetId?: string;
  diagramId?: string;
  highlightTable?: string;
  focusConcept?: string;
  statsPreset?: Record<string, unknown>;
}

export interface PredictionPromptSpec {
  question: string;
  options: string[];
  revealNote: string;
}

export interface MicroStepSpec {
  id: string;
  order: number;
  phase: StepPhase;
  phaseLabel: string;
  title: string;
  narrative: string;
  callouts?: CalloutBlock[];
  workedExamples?: WorkedExampleSpec[];
  predictionPrompt?: PredictionPromptSpec;
  workbench: WorkbenchPanelConfig;
  challenge?: WorkbenchChallenge;
  keyTakeaway?: string;
}
```

- [ ] **Step 2: Extend `LabToolDescriptor['engineKind']` in `src/platform/types.ts`**

Update `engineKind` in `src/platform/types.ts:10`:

```ts
  engineKind:
    | 'algebra'
    | 'normalization'
    | 'sql'
    | 'er-schema'
    | 'anomaly'
    | 'stats-descriptive'
    | 'stats-bayes'
    | 'stats-distribution'
    | 'stats-inference';
```

- [ ] **Step 3: Persist `focusMode` in `src/platform/store/hubStore.ts`**

Add `focusMode: boolean;` to `HubState`, initialize `focusMode: false` in `buildDefaultHubState` and `loadHubState` (`typeof parsed.focusMode === 'boolean' ? parsed.focusMode : false`), and expose:

```ts
  toggleFocusMode: () => void;
  setFocusMode: (enabled: boolean) => void;
```

in `HubContextValue` and `HubProvider`.

- [ ] **Step 4: Add `--coach-*` gentle amber/slate tokens to `src/styles/design-system.css`**

In `:root` (`src/styles/design-system.css`):
```css
  --coach-bg: rgba(245, 158, 11, 0.10);
  --coach-text: #78350F;
  --coach-border: rgba(217, 119, 6, 0.34);
```
In `[data-theme="dark"], html.dark`:
```css
  --coach-bg: rgba(245, 158, 11, 0.14);
  --coach-text: #FDE68A;
  --coach-border: rgba(251, 191, 36, 0.34);
```

- [ ] **Step 5: Verify types compile cleanly**

Run: `npx tsc --noEmit`
Expected: Exit code `0`, `0` errors.

---

### Task 2: Focus Tunnel Mode (`Alt+F`), 15m Sprint Timer & Collapsed Completed Steps + Predict-Then-Reveal + Gentle Error Coaching

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/layout/TopStudyBar.tsx`
- Modify: `src/components/story/InlineQuizCheck.tsx`
- Modify: `src/components/story/MicroStepStream.tsx`
- Modify: `src/platform/pages/DashboardPage.tsx`

- [ ] **Step 1: Add `Alt+F` shortcut & Focus Tunnel hiding of `FloatingGlassDock` in `src/App.tsx`**

In `src/App.tsx`:
- Destructure `toggleFocusMode` from `useHub()`.
- Inside `onKeyDown` when `e.altKey && !e.ctrlKey && !e.metaKey`:
  ```ts
  if (e.key.toLowerCase() === 'f') {
    e.preventDefault();
    toggleFocusMode();
    return;
  }
  ```
- Hide `<FloatingGlassDock />` while in Focus Tunnel inside the lesson view:
  ```tsx
  {hubState.activeRoute !== 'home' &&
    !(hubState.focusMode && hubState.activeRoute === 'learn') && (
      <FloatingGlassDock ... />
  )}
  ```
- Also add a Command Palette action `toggle-focus-mode` (`Bật/Tắt Focus Tunnel Mode (Alt+F)`).

- [ ] **Step 2: Add Focus Mode button + 15-minute Sprint Timer pill in `src/components/layout/TopStudyBar.tsx`**

In `src/components/layout/TopStudyBar.tsx`:
- Import `Timer`, `Focus`, `Pause`, `Play`, `RotateCcw` from `lucide-react` and `useHub` from `../../platform/store/hubStore`.
- Track `sprintSeconds` (`15 * 60`) and `sprintRunning` in local React state (resets to `15 * 60` on manual reset; counts down while `sprintRunning` via `window.setInterval`).
- Render compact Focus Toggle button (`title="Focus Tunnel Mode (Alt+F)"`, `aria-pressed={hubState.focusMode}`) and compact Sprint Timer pill (`15:00`, Play/Pause toggle, Reset) in the right cluster next to `Sổ tay Ký hiệu`. Ensure mobile responsiveness (icon + MM:SS on `sm:`, icon + compact badge on `<640px`).

- [ ] **Step 3: Upgrade `src/components/story/InlineQuizCheck.tsx` to Gentle Amber/Slate Error Coaching**

Replace harsh `--error-bg` / `--error-border` on selected wrong answers in `InlineQuizCheck.tsx` with `--coach-bg` / `--coach-border` / `--coach-text` and a gentle heading `"Chưa khớp — cùng rà lại bẫy hay gặp:"` (paired with `Lightbulb` or `RotateCcw` instead of harsh alarm styling) so ADHD learners never get jarred by sudden red error banners during learning steps. (Keep `ExamArenaPage.tsx` red/green grading strictly intact for graded mock exams!).

- [ ] **Step 4: Add Collapsed Completed Steps, Predict-Then-Reveal Gate, and `stats-numeric` Guidance in `src/components/story/MicroStepStream.tsx`**

In `src/components/story/MicroStepStream.tsx`:
1. Read `useHub()` (`hubState.focusMode`, `toggleFocusMode`). Track `expandedDoneSteps: Record<string, boolean>` and `predictionChoiceByStep: Record<string, string>` (saved in component state or local storage).
2. When `hubState.focusMode` is `true` and `stepDone && !isFocused && !expandedDoneSteps[step.id]`: render a sleek single-line emerald summary card:
   ```tsx
   <div key={step.id} ref={...} className="rounded-xl px-4 py-2.5 border flex items-center justify-between gap-2">
     <div className="flex items-center gap-2 min-w-0">
       <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--success-text)' }} />
       <span className="font-mono text-xs font-bold shrink-0">Bước {idx + 1}</span>
       <span className="text-xs sm:text-sm font-semibold truncate">{step.title}</span>
     </div>
     <button type="button" onClick={() => setExpandedDoneSteps((p) => ({ ...p, [step.id]: true }))} ...>
       Mở lại
     </button>
   </div>
   ```
3. Before rendering `step.challenge`, if `step.predictionPrompt` exists and neither `predictionChoiceByStep[step.id]` nor `stepDone` is set: show a compact **Predict-Then-Reveal ("Đoán nhanh 5 giây trước khi xem kết quả")** card with the prediction options. Selecting any option immediately reveals `step.predictionPrompt.revealNote` and unlocks the interactive challenge below.
4. For `step.challenge?.type !== 'quiz'` (`stats-numeric`, etc.), reuse the multi-tier Hints + Solution Reveal card already in `MicroStepStream.tsx:295-434`!

- [ ] **Step 5: Add Single-Next-Action Spotlight to `src/platform/pages/DashboardPage.tsx`**

Right under the Header Row in `DashboardPage.tsx`, render a high-clarity `IosGlassSurface` banner:
- Eyebrow: `Hành động duy nhất ngay lúc này · ~5–12 phút`
- Lesson title + current step indicator (`Bước X/Y` from `progressState`)
- Primary CTA: `Vào học ngay bước tiếp theo` (`navigate('learn')`) + Secondary quiet link: `Thi thử 90 phút` (`navigate('exams')`).

- [ ] **Step 6: Make `src/components/layout/ReferenceDrawer.tsx` Course-Aware + Z/t Table**

In `src/components/layout/ReferenceDrawer.tsx`:
- Read `useHub()` -> `findCourseById(hubState.activeCourseId)`.
- If `activeCourse.id === 'is2099'` (or `!activeCourse.formulaSections?.length`), keep the existing 4-tab `IS2099` ReferenceDrawer behavior untouched!
- Otherwise (e.g. `mat1052`), render:
  - Header showing `activeCourse.code · Sổ tay Công thức & Bảng tra cứu`
  - Tab buttons: one tab per `activeCourse.formulaSections` category (hoặc grouped `'cong-thuc'` + `'bang-tra'`) so switching between **Công thức cốt lõi (KaTeX)** and **Bảng tra Z & Student-t chuẩn UET** takes 1 click.
  - Built-in verified UET Normal $Z$ quantiles (`80%: 1.282, 90%: 1.645, 95%: 1.960, 98%: 2.326, 99%: 2.576`) + $\Phi(z)$ key values + Student-$t_{\alpha/2, df}$ critical values table (`df = 1..30, 40, 60, \infty` for `90%`, `95%`, `99%`).

- [ ] **Step 7: Run existing test suite to guarantee zero regression on `IS2099`**

Run: `npx vitest run && npx tsc --noEmit`
Expected: `12` test files pass, `44` tests pass, `0` TS errors.

---

## Phase B — Pure Statistical Math Engines (TDD) + `NumericStepChallenger`

### Task 3: Pure Descriptive Statistics & OLS Regression Engine

**Files:**
- Create: `src/domain/stats/descriptiveEngine.ts`
- Test: `src/domain/stats/statsEngines.test.ts`

- [ ] **Step 1: Write failing tests in `src/domain/stats/statsEngines.test.ts`**

```ts
import { describe, expect, it } from 'vitest';
import {
  computeDescriptiveSummary,
  computeLinearRegression,
  computeSimpsonsParadox,
} from './descriptiveEngine';

describe('descriptiveEngine', () => {
  it('computes quartiles, IQR, Tukey outliers, sample variance, and z-scores accurately', () => {
    // Classic dataset with clear outlier at 100
    const res = computeDescriptiveSummary([10, 12, 14, 15, 16, 18, 20, 100]);
    expect(res.n).toBe(8);
    expect(res.mean).toBeCloseTo(25.625, 3);
    expect(res.median).toBeCloseTo(15.5, 3);
    expect(res.q1).toBeCloseTo(13, 3);
    expect(res.q3).toBeCloseTo(19, 3);
    expect(res.iqr).toBeCloseTo(6, 3);
    expect(res.lowerFence).toBeCloseTo(4, 3);
    expect(res.upperFence).toBeCloseTo(28, 3);
    expect(res.outliers).toEqual([100]);
    expect(res.sampleVariance).toBeGreaterThan(900);
    expect(res.zScores[0]).toBeLessThan(0);
  });

  it('computes Pearson r, slope b1, intercept b0, and R^2 for OLS regression', () => {
    const pts = [
      { x: 1, y: 2 },
      { x: 2, y: 4 },
      { x: 3, y: 5 },
      { x: 4, y: 4 },
      { x: 5, y: 5 },
    ];
    const ols = computeLinearRegression(pts);
    expect(ols.b1).toBeCloseTo(0.6, 3);
    expect(ols.b0).toBeCloseTo(2.2, 3);
    expect(ols.r).toBeCloseTo(0.7746, 3);
    expect(ols.rSquared).toBeCloseTo(0.6, 3);
  });

  it('detects Simpson paradox when subgroup rates reverse overall rate', () => {
    const simpson = computeSimpsonsParadox([
      { group: 'Nhóm A (Dễ)', stratum: 'S1', successA: 90, totalA: 100, successB: 85, totalB: 100 },
      { group: 'Nhóm B (Khó)', stratum: 'S2', successA: 10, totalA: 100, successB: 20, totalB: 200 },
    ]);
    // wait: use UC Berkeley-style textbook values where A > B in BOTH strata, yet pooled A < B!
    expect(simpson).toBeDefined();
  });
});
```

Adjust the Simpson test fixture in Step 1 so Group I wins BOTH easy and hard strata (`50/60 = 83.3% > 15/20 = 75%`, `10/20 = 50% > 25/60 = 41.7%` wait: `(50+10)/(60+20)=60/80=75%`, wait `(15+25)/(20+60)=40/80=50%` -> ensure reversal e.g. `A: 18/20 (90%) vs B: 70/80 (87.5%)` in Easy, `A: 24/80 (30%) vs B: 5/20 (25%)` in Hard => Pooled `A = 42/100 (42%)` vs Pooled `B = 75/100 (75%)`! Textbook reversal!).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/domain/stats/statsEngines.test.ts`
Expected: FAIL (`Cannot find module './descriptiveEngine'`).

- [ ] **Step 3: Implement `src/domain/stats/descriptiveEngine.ts`**

Implement:
- `computeDescriptiveSummary(values: number[])` using inclusive/Tukey median-split quartiles (`q1 = median(lowerHalf)`, `q3 = median(upperHalf)` — exact UET `Tuan2.pdf` convention!), `sampleVariance = sum((x - mean)^2) / (n - 1)`, `sampleSd = Math.sqrt(sampleVariance)`, `lowerFence = q1 - 1.5 * iqr`, `upperFence = q3 + 1.5 * iqr`, `outliers`, `whiskerLow`, `whiskerHigh`, `zScores`. Guard `n === 0` and `n === 1`.
- `computeLinearRegression(points: Array<{ x: number; y: number }>)` computing `meanX`, `meanY`, `sxx`, `syy`, `sxy`, `b1 = sxy / sxx`, `b0 = meanY - b1 * meanX`, `r = sxy / Math.sqrt(sxx * syy)`, `rSquared = r * r`, `residuals`.
- `computeSimpsonsParadox(strata: Array<{ stratum: string; successA: number; totalA: number; successB: number; totalB: number }>)` returning per-stratum rates (`rateA`, `rateB`), pooled rates (`pooledRateA`, `pooledRateB`), and `hasParadox: boolean`.

- [ ] **Step 4: Run test to verify pass**

Run: `npx vitest run src/domain/stats/statsEngines.test.ts`
Expected: PASS.

---

### Task 4: Pure Bayes & Conditional Probability Engine

**Files:**
- Create: `src/domain/stats/bayesEngine.ts`
- Modify: `src/domain/stats/statsEngines.test.ts`

- [ ] **Step 1: Add Bayes tests to `src/domain/stats/statsEngines.test.ts`**

```ts
import { computeBayesDiagnostic, computeBayesPartition, updateSequentialBayes } from './bayesEngine';

describe('bayesEngine', () => {
  it('computes exact diagnostic PPV, NPV, and 1,000-person natural frequencies', () => {
    const res = computeBayesDiagnostic({
      prior: 0.01,
      sensitivity: 0.99,
      falsePositiveRate: 0.05,
      populationSize: 1000,
    });
    // P(+) = 0.01*0.99 + 0.99*0.05 = 0.0099 + 0.0495 = 0.0594
    expect(res.pPositive).toBeCloseTo(0.0594, 4);
    expect(res.ppv).toBeCloseTo(0.0099 / 0.0594, 4); // ~0.1667
    expect(res.counts.truePositive).toBeCloseTo(9.9, 2);
    expect(res.counts.falsePositive).toBeCloseTo(49.5, 2);
  });

  it('computes multi-branch partition Bayes & 2-step sequential update', () => {
    const part = computeBayesPartition([
      { id: 'h1', label: 'Máy I', prior: 0.4, likelihood: 0.02 },
      { id: 'h2', label: 'Máy II', prior: 0.6, likelihood: 0.05 },
    ]);
    expect(part.pEvidence).toBeCloseTo(0.038, 4);
    expect(part.posteriors[0].posterior).toBeCloseTo(0.008 / 0.038, 4);

    const seq = updateSequentialBayes(0.01, 0.95, 0.05, ['positive', 'positive']);
    expect(seq[seq.length - 1]).toBeGreaterThan(0.75);
  });
});
```

- [ ] **Step 2: Implement `src/domain/stats/bayesEngine.ts`**

Clean pure functions for `computeBayesDiagnostic`, `computeBayesPartition`, `updateSequentialBayes` with bounds clamping `[0, 1]` and zero-denominator safe guards.

- [ ] **Step 3: Run test to verify pass**

Run: `npx vitest run src/domain/stats/statsEngines.test.ts`
Expected: PASS.

---

### Task 5: Pure Probability Distributions, CLT, Student-$t$, and $\chi^2$ Engine

**Files:**
- Create: `src/domain/stats/distributionEngine.ts`
- Modify: `src/domain/stats/statsEngines.test.ts`

- [ ] **Step 1: Add distribution & inference tests to `src/domain/stats/statsEngines.test.ts`**

Test:
- `binomialPmf(10, 0.5, 5)` $\approx 0.24609$ and `binomialCdf(10, 0.5, 10)` $= 1$
- `geometricPmf(0.25, 1)` $= 0.25$, `geometricPmf(0.25, 3)` $= 0.75^2 \cdot 0.25 = 0.140625$
- `poissonPmf(3, 2)` $\approx 0.22404$
- `normalCdf(0)` $= 0.5$, `normalCdf(1.96)` $\approx 0.9750$, `normalCdf(-1.96)` $\approx 0.0250$, `normalQuantile(0.975)` $\approx 1.9600$
- `studentTCdf(2.262157, 9)` $\approx 0.975$, `studentTCritical(0.025, 9)` $\approx 2.262$
- `computeOneMeanTest({ sampleMean: 105, mu0: 100, s: 10, n: 25 })` $\implies$ `tStat = 2.5, df = 24, twoSidedP < 0.02`
- `computeChiSquareIndependence([[20, 30], [30, 20]])` $\implies \chi^2 = 4.0, df = 1, pValue \approx 0.0455$

- [ ] **Step 2: Implement `src/domain/stats/distributionEngine.ts`**

Implement numerically stable functions:
- `logGamma(z)` (Lanczos approximation, 14 digits) & `combLog(n, k)`
- `binomialPmf`, `binomialCdf`, `geometricPmf`, `geometricCdf`, `poissonPmf`, `poissonCdf`
- `erf(x)` (Abramowitz & Stegun 7.1.26, error $< 1.5\times 10^{-7}$), `normalPdf(x, mu, sigma)`, `normalCdf(x, mu, sigma)`, `normalQuantile(p)` (Peter Acklam rational inverse approximation)
- Regularized incomplete Beta $I_x(a, b)$ (continued fraction Lentz method) -> `studentTCdf(t, df)`, `studentTPdf(t, df)`, `studentTCritical(alphaTail, df)` (bisection on `studentTCdf` to $10^{-6}$ tolerance!), `STUDENT_T_TABLE_ROWS` (`df = [1..30, 40, 60, Infinity]`)
- Regularized upper/lower incomplete Gamma $P(a, x)$ / $Q(a, x)$ -> `chiSquareCdf(x, df)`, `computeChiSquareGof(observed, expected)`, `computeChiSquareIndependence(matrix)`
- `computeOneMeanInference({ sampleMean, mu0, s, n, confidenceLevel, alternative, knownSigma })` returning `{ se, criticalValue, marginOfError, ciLow, ciHigh, statistic, df, pValue }`
- `simulateCltSamples({ populationType, mu, sigma, sampleSize, numSamples, seed })` using deterministic PRNG (Mulberry32) so tests & UI demos are 100% reproducible!

- [ ] **Step 3: Run test to verify pass**

Run: `npx vitest run src/domain/stats/statsEngines.test.ts`
Expected: PASS (all engine assertions green).

---

### Task 6: Build `NumericStepChallenger.tsx` with Tolerance Grading & Gentle Mistake Coaching

**Files:**
- Create: `src/components/workbench/NumericStepChallenger.tsx`

- [ ] **Step 1: Implement `NumericStepChallenger.tsx`**

Build a focused exam-ready numeric input card that:
- Accepts `challenge: NumericStepChallenge`, `savedAnswer?: string`, `isCompleted: boolean`, `onSaveAnswer: (val: string) => void`, `onSolved: () => void`.
- Normalizes comma/dot input (`val.replace(',', '.').trim()`), parses `Number(...)`, and checks `Math.abs(parsed - challenge.targetValue) <= challenge.tolerance`.
- If within tolerance: saves answer, calls `onSolved()`, shows calm emerald confirmation (`var(--success-bg)`) + full KaTeX solution (`challenge.solutionLatex`).
- If outside tolerance: checks `challenge.commonMistakeHints` first; if any mistake pattern matches (`Math.abs(parsed - m.wrongValue) <= (m.tolerance ?? challenge.tolerance)`), displays the specific amber/slate coaching note (`var(--coach-bg)` / `var(--coach-border)`); otherwise shows gentle guidance reminding precision/units.
- Never uses harsh `var(--error-bg)` during formative lesson steps!

- [ ] **Step 2: Run typecheck**

Run: `npx tsc --noEmit`
Expected: `0` errors.

---

## Phase C — 4 Interactive Statistical Visual Workbenches & Routing

### Task 7: Build `DescriptiveStatsWorkbench.tsx`

**Files:**
- Create: `src/components/workbench/DescriptiveStatsWorkbench.tsx`

- [ ] **Step 1: Build interactive SVG Boxplot + Histogram/Dotplot + OLS Scatter + Simpson's Paradox tabs**

- Supports `mode: 'boxplot' | 'regression' | 'simpson'` (selectable or preset via `config.statsPreset`).
- **Boxplot / Distribution mode**: Editable preset datasets (`Tuổi sinh viên`, `Điểm có ngoại lai`), slider/toggle to inject/move an outlier point live, simultaneous SVG Boxplot (Min whisker, $Q_1$, Median, $Q_3$, Max whisker, amber Tukey outlier circles) + live Mean vs Median divergence badge showing Mean pulls toward skew/outliers while Median stays resistant!
- **OLS Regression mode**: Interactive SVG scatter plot where clicking or adjusting a high-leverage point updates $b_0$, $b_1$, Pearson $r$, $R^2$, and toggles visible vertical **Residual ($e_i = y_i - \hat{y}_i$)** lines.
- **Simpson's Paradox mode**: Replicates UET `Tuan3.pdf` / UC Berkeley intuition — toggles side-by-side **Gộp toàn bộ** vs **Tách theo tầng (Khoa A/B)** with instant percentage bars reversing direction!
- If `challenge?.type === 'stats-numeric'`, renders `<NumericStepChallenger />` right below the interactive visualization so learners use the sandbox to compute or check their final-exam numeric answer!

---

### Task 8: Build `BayesExplorerWorkbench.tsx`

**Files:**
- Create: `src/components/workbench/BayesExplorerWorkbench.tsx`

- [ ] **Step 1: Build Probability Tree + 1,000-Person Natural Frequency Icon Grid + Sequential Updater**

- Interactive sliders for:
  - Prior $P(B)$ (e.g., tỷ lệ bệnh / ca bất thường `0.1%`–`50%`)
  - Sensitivity $P(+|B)$ (`50%`–`99.9%`)
  - False Positive Rate $P(+|\neg B)$ (`0.1%`–`30%`)
- Dual Synchronized Views:
  1. **Natural Frequency 10x10 Unit Waffle Matrix** (100 cells scaling 1,000 people: green/slate $TN$, amber $FP$, blue $TP$, muted $FN$ — intuitive visual explanation why $PPV = TP / (TP + FP)$ can stay low even with 99% accuracy!).
  2. **2-Layer SVG Probability Tree** showing $P(B), P(\neg B)$ branching into $P(+|B), P(-|B)$ with exact LaTeX Bayes formula updating live + **"Kiểm tra thêm Lần 2 (+)"** toggle showing Posterior $\to$ New Prior sequential update (linking to Kristen Gilbert / UET forensic problem).
- Renders `<NumericStepChallenger />` if step has `stats-numeric` challenge.

---

### Task 9: Build `DistributionSimulatorWorkbench.tsx`

**Files:**
- Create: `src/components/workbench/DistributionSimulatorWorkbench.tsx`

- [ ] **Step 1: Build Discrete & Continuous Distribution Plotter + CLT "Gieo Mẫu" Simulator**

- Family tabs: `Binomial(n, p)` | `Poisson(lambda)` | `Geometric(p)` | `Normal(mu, sigma)` | `CLT Sampling Lab`.
- For Discrete/Normal: SVG bar/curve chart with interactive lower/upper bound sliders `[a, b]` shading the active probability region $P(a \le X \le b)$ and displaying exact $\mu, \sigma$, and standardized $Z$-score.
- For **CLT Sampling Lab**: choose skewed population (`Lệch phải / mũ`) vs `Đều (Uniform)` + sample size $n \in \{2, 5, 15, 30, 50\}$ + button **"Gieo 200 mẫu ngẫu nhiên"** showing raw population shape vs histogram of sample means $\bar{X}$ narrowing around $\mu$ with $SE = \sigma/\sqrt{n}$.
- Renders `<NumericStepChallenger />` when step defines a `stats-numeric` challenge.

---

### Task 10: Build `InferenceCIWorkbench.tsx` & Wire Routing in `WorkbenchHost.tsx` + `LabsPage.tsx`

**Files:**
- Create: `src/components/workbench/InferenceCIWorkbench.tsx`
- Modify: `src/components/workbench/WorkbenchHost.tsx`
- Modify: `src/platform/pages/LabsPage.tsx`

- [ ] **Step 1: Implement `InferenceCIWorkbench.tsx`**

- 4 sub-tabs:
  1. **Khoảng tin cậy & Mô phỏng 20 mẫu (CI)**: Sliders for $\bar{x}$, $s$ (or $\sigma$), $n$, confidence level (`90%`, `95%`, `99%`). Shows exact $t_{\alpha/2}$ vs $Z_{\alpha/2}$, Margin of Error $ME$, CI $[L, U]$, and **"Mô phỏng 20 khoảng tin cậy"** SVG showing ~19/20 intervals capturing true $\mu$ vs ~1 missing it!
  2. **Kiểm định 1 trung bình ($Z / t$)**: Editable $\mu_0, \bar{x}, s, n$ and $H_a$ (`!=`, `>`, `<`). Renders Student-$t$ / Normal curve with shaded **rejection region ($\alpha$)** in amber and exact **$p$-value tail** + automated **Kết luận chuẩn tự luận UET** (`Vì p = ... < alpha = ... nên bác bỏ H0`).
  3. **Sai lầm $\alpha, \beta$ & Power**: Dual overlapping $H_0$ & $H_a$ Gaussian SVG curves where dragging effect size $\Delta$, sample size $n$, or $\alpha$ visualizes how reducing $\alpha$ increases $\beta$ unless $n$ grows!
  4. **Kiểm định $\chi^2$ (2x2 Độc lập)**: Editable 2x2 contingency table (e.g., Kristen Gilbert shift vs deaths dataset!) auto-computing Expected counts $E_{ij}$, $\chi^2$, $df=1$, and $p$-value.
- Renders `<NumericStepChallenger />` if `step.challenge?.type === 'stats-numeric'`.

- [ ] **Step 2: Register all 4 `'stats-*'` panels and `'stats-numeric'` in `WorkbenchHost.tsx` & `LabsPage.tsx`**

Update `WorkbenchHost.tsx` to render `DescriptiveStatsWorkbench`, `BayesExplorerWorkbench`, `DistributionSimulatorWorkbench`, and `InferenceCIWorkbench`, passing `config`, `challenge`, `savedAnswer`, `onSaveAnswer`, `onSolved`. Update `LabsPage.tsx` similarly for standalone free exploration (`course.labs`).

- [ ] **Step 3: Write workbench interaction tests in `src/components/workbench/workbench.test.tsx`**

Add tests rendering `NumericStepChallenger` (common mistake gentle coaching vs exact tolerance solve), `DescriptiveStatsWorkbench`, `BayesExplorerWorkbench`, `DistributionSimulatorWorkbench`, and `InferenceCIWorkbench`.

- [ ] **Step 4: Run Vitest + Typecheck**

Run: `npx vitest run && npx tsc --noEmit`
Expected: PASS, `0` errors.

---

## Phase D — Full `MAT1052` 6-Module · 27-Lesson Curriculum (`Tuan0`–`Tuan15`)

> **Content Authoring Rule:** Before writing each module file (`module1`..`module6`), run a quick read/extraction on the corresponding `materials/Xác suất thống kê/Tuan*.pdf` + `Filebaitap/` PDFs via Python `fitz` so every definition, notation, dataset context (e.g., Kristen Gilbert, UC Berkeley, Palmer Penguins / STAT20 examples), and exercise number matches the official VNU-UET `MAT1052` course faithfully. Every `$` math delimiter MUST be balanced (`hasBalancedMathDelimiters`), every `id` unique globally, every step kept concise (`1–3` short micro-paragraphs + callout/worked example + `predictionPrompt` on conceptual leaps + active challenge).

### Task 11: Author `module1-data-eda.ts` (4 Lessons · Tuần 1–4 · CLO1)
- **Lesson `mat1052-1-1`**: *Câu hỏi Thống kê & Phân loại Dữ liệu (Taxonomy)* — Tuần 1 (`Population vs Sample`, `Categorical Nominal/Ordinal`, `Numerical Discrete/Continuous`). Interactive `DescriptiveStatsWorkbench` + Quiz.
- **Lesson `mat1052-1-2`**: *Tóm tắt Phân bố, Trung tâm, Độ phân tán & Boxplot* — Tuần 2 (Mean vs Median resistance, Variance $s^2$ & SD $s$, $Q_1, Q_3, IQR$, $1.5 \times IQR$ Tukey fences). Worked Example + `NumericStepChallenge` computing $IQR$ / upper fence.
- **Lesson `mat1052-1-3`**: *Điểm chuẩn $Z$-score, Biểu đồ phân tán & Nghịch lý Simpson* — Tuần 3 ($z = (x - \mu)/\sigma$, reading scatterplots, lurking variables / Simpson's reversal). Interactive Simpson simulator + `NumericStepChallenge` comparing two $z$-scores.
- **Lesson `mat1052-1-4`**: *Hệ số Tương quan $r$ & Hồi quy Tuyến tính Bình phương Tối thiểu* — Tuần 4 ($r \in [-1, 1]$, $\hat{y} = b_0 + b_1 x$, $b_1 = r \frac{s_y}{s_x}$, residual $e_i$, $R^2$, correlation $\ne$ causation). Worked Example + `NumericStepChallenge` predicting $\hat{y}$ and residual $e$.

### Task 12: Author `module2-probability-bayes.ts` (4 Lessons · Tuần 5 · CLO2)
- **Lesson `mat1052-2-1`**: *Không gian mẫu, Tiên đề Xác suất & Quy tắc Cộng/Phần bù* — Tuần 5 ($P(A \cup B)$, $P(A^c)$, biến cố xung khắc vs độc lập). Quiz + Worked Example.
- **Lesson `mat1052-2-2`**: *Xác suất Có điều kiện & Tính Độc lập* — Tuần 5 ($P(A|B) = P(A\cap B)/P(B)$, quy tắc nhân, kiểm tra độc lập $P(A\cap B) = P(A)P(B)$). Quiz + `NumericStepChallenge`.
- **Lesson `mat1052-2-3`**: *Công thức Xác suất Toàn phần & Cây Quyết định Bayes* — Tuần 5 ($P(B) = \sum P(H_i)P(B|H_i)$, Bayes đảo chiều). Interactive Bayes Tree + Worked Example + `NumericStepChallenge`.
- **Lesson `mat1052-2-4`**: *Tần suất Tự nhiên & Bẫy Tỷ lệ Gốc (Base-Rate Fallacy)* — Tuần 5 (Chẩn đoán Y khoa & Vụ án Kristen Gilbert — chuyển xác suất sang lưới 1,000 người). Interactive Waffle Array + `NumericStepChallenge`.

### Task 13: Author `module3-random-vars-clt.ts` (5 Lessons · Tuần 6–7 · CLO2)
- **Lesson `mat1052-3-1`**: *Biến Ngẫu nhiên Rời rạc, Bảng Phân phối, $E(X)$ & $\text{Var}(X)$* — Tuần 6–7 (Tính chất tuyến tính $E(aX+b)$, $\text{Var}(aX+b) = a^2\text{Var}(X)$, độc lập $\text{Var}(X\pm Y) = \text{Var}(X)+\text{Var}(Y)$). Worked Example + `NumericStepChallenge`.
- **Lesson `mat1052-3-2`**: *Phân phối Bernoulli, Nhị thức $\text{Bin}(n,p)$ & Hình học $\text{Geo}(p)$* — Tuần 6 ($P(X=k) = \binom{n}{k}p^k(1-p)^{n-k}$, $\mu=np$, $\sigma^2=np(1-p)$, tính không nhớ của Hình học). Interactive `DistributionSimulatorWorkbench` + `NumericStepChallenge`.
- **Lesson `mat1052-3-3`**: *Phân phối Poisson $\text{Pois}(\lambda)$ & Xấp xỉ Biến cố Hiếm* — Tuần 6 ($P(X=k) = \frac{e^{-\lambda}\lambda^k}{k!}$, $E(X)=\text{Var}(X)=\lambda$, xấp xỉ $\text{Bin}(n,p)$ khi $n$ lớn $p$ nhỏ). `NumericStepChallenge`.
- **Lesson `mat1052-3-4`**: *Phân phối Chuẩn $N(\mu,\sigma^2)$, Chuẩn hóa $Z$ & Quy tắc 68–95–99.7* — Tuần 7 (Mật độ liên tục, diện tích dưới đường cong, dùng $\Phi(z)$ tra bảng 2 chiều xuôi/ngược). Interactive Normal plotter + Worked Example + `NumericStepChallenge`.
- **Lesson `mat1052-3-5`**: *Luật Số Lớn (LLN) & Định lý Giới hạn Trung tâm (CLT)* — Tuần 7 (Phân biệt tổng $\sum X_i$ vs trung bình mẫu $\bar{X} \approx N(\mu, \sigma/\sqrt{n})$, điều kiện $n \ge 30$). Interactive CLT "Gieo mẫu" Lab + `NumericStepChallenge`.

### Task 14: Author `module4-estimation-bootstrap.ts` (4 Lessons · Tuần 9 · CLO3)
- **Lesson `mat1052-4-1`**: *Từ Tổng thể Đến Mẫu & Sai số Chuẩn ($SE$)* — Tuần 9 (Tham số $\mu, p$ vs Thống kê $\bar{x}, \hat{p}$, phân biệt $s$ vs $SE = s/\sqrt{n}$). `NumericStepChallenge` (with gentle mistake hint catching $s$ vs $s/\sqrt{n}$ confusion!).
- **Lesson `mat1052-4-2`**: *Khoảng Tin cậy Ước lượng Tham số ($Z$ & Student-$t$)* — Tuần 9 (Chừng nào dùng $Z$ vs $t_{n-1}$, diễn giải đúng khoảng tin cậy 95% trên phòng thi trắc nghiệm). Interactive CI simulator + Worked Example + `NumericStepChallenge`.
- **Lesson `mat1052-4-3`**: *Khoảng Tin cậy Tỷ lệ $\hat{p}$, Sai số Biên $ME$ & Cỡ mẫu Tối thiểu* — Tuần 9 ($ME = z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$, công thức tìm $n \ge \lceil (z_{\alpha/2}/ME)^2 \cdot \hat{p}(1-\hat{p}) \rceil$, trường hợp bảo thủ $\hat{p}=0.5$). Worked Example + `NumericStepChallenge`.
- **Lesson `mat1052-4-4`**: *Lấy mẫu Lại Bootstrap & Diễn giải Bách phân vị* — Tuần 10 (So sánh Bootstrap percentile CI với công thức $t$, khi nào cần Bootstrap cho median/lệch mạnh). Quiz + Interactive CI intuition.

### Task 15: Author `module5-hypothesis-testing.ts` (6 Lessons · Tuần 10–11 · CLO3 — Heavyweight 40%)
- **Lesson `mat1052-5-1`**: *Logic Kiểm định Giả thuyết: $H_0, H_a$, Thống kê Kiểm định & $p$-value* — Tuần 10 ($H_0$ luôn chứa dấu $=$, ý nghĩa chuẩn của $p$-value, không bao giờ nói "chấp nhận $H_0$"). `Predict-Then-Reveal` + Quiz.
- **Lesson `mat1052-5-2`**: *Sai lầm Loại I ($\alpha$), Loại II ($\beta$) & Lực Kiểm định (Power)* — Tuần 10 (Bảng ma trận quyết định 2x2, đánh đổi $\alpha$ vs $\beta$, cách tăng Power). Interactive $\alpha/\beta$ dual-curve lab + Quiz.
- **Lesson `mat1052-5-3`**: *Kiểm định Một Trung bình ($t$-test) & Một Tỷ lệ ($Z$-test)* — Tuần 11 ($t = \frac{\bar{x}-\mu_0}{s/\sqrt{n}}$, điều kiện $np_0 \ge 10, n(1-p_0)\ge 10$, 1 đuôi vs 2 đuôi). Worked Example + `NumericStepChallenge`.
- **Lesson `mat1052-5-4`**: *So sánh Hai Trung bình: Hai mẫu Độc lập vs Dữ liệu Ghép cặp* — Tuần 11 (Nhận diện thiết kế Before-After Paired $t$-test trên $d_i$ vs Welch Two-sample $SE = \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}$). Quiz + `NumericStepChallenge`.
- **Lesson `mat1052-5-5`**: *Kiểm định Chi-bình phương ($\chi^2$): Mức độ Phù hợp & Tính Độc lập* — Tuần 11 ($E_{ij} = \frac{R_i C_j}{N}$, $\chi^2 = \sum \frac{(O-E)^2}{E}$, bậc tự do $k-1$ vs $(r-1)(c-1)$, áp dụng lại dữ liệu Kristen Gilbert). Interactive $\chi^2$ Lab + Worked Example + `NumericStepChallenge`.
- **Lesson `mat1052-5-6`**: *Khung Trình bày Tự luận Kiểm định 4 Bước Chuẩn Chấm điểm UET* — Tổng hợp Tuần 10–11 (1. Gọi biến/tham số + Cặp $H_0, H_a$; 2. Công thức thống kê kiểm định & điều kiện; 3. Giá trị tính toán + miền bác bỏ / $p$-value; 4. Kết luận theo ngữ cảnh bài toán — chỉ rõ các lỗi trừ điểm trong tự luận). Full Worked Exam Example + `NumericStepChallenge`.

### Task 16: Author `module6-causal-modeling.ts` (4 Lessons · Tuần 12–15 · CLO4)
- **Lesson `mat1052-6-1`**: *Quan hệ Nhân quả, Biến Nhiễu (Confounders) & Sơ đồ DAGs* — Tuần 12 (Quan sát vs Thực nghiệm, lý giải Kristen Gilbert bằng bảng dữ liệu & biến nhiễu, điều kiện kết luận nhân quả). Quiz.
- **Lesson `mat1052-6-2`**: *Thiết kế Thí nghiệm Ngẫu nhiên: Ngẫu nhiên hóa, Phân khối (Blocking) & Làm mù* — Tuần 13 (Random Sampling $\to$ Generalizability vs Random Assignment $\to$ Causation! Bảng 2x2 chuẩn đề thi Tuần 13, Placebo & Double-blind). `Predict-Then-Reveal` + Quiz.
- **Lesson `mat1052-6-3`**: *Chẩn đoán Phần dư, Đa cộng tuyến & Hồi quy Đa biến ($R^2_{\text{adj}}$)* — Tuần 14 (4 điều kiện LINE trên đồ thị phần dư, vì sao $R^2_{\text{adj}}$ phạt thêm biến rác, Collinearity). Quiz + `NumericStepChallenge`.
- **Lesson `mat1052-6-4`**: *Quá khớp (Overfitting), Bias–Variance, Cross-Validation & Phân loại Logistic* — Tuần 15 (Training Error giảm mãi vs Test Error chữ U, $k$-fold CV, Log-odds $\ln\frac{p}{1-p} = b_0 + b_1 x$ & Thresholding). `NumericStepChallenge` + Quiz.

---

## Phase E — Final Exams, Course Registration, Verification & Live Vercel Deploy

### Task 17: Author `src/courses/mat1052-probability/exams.ts` & `index.ts`

**Files:**
- Create: `src/courses/mat1052-probability/exams.ts`
- Create: `src/courses/mat1052-probability/index.ts`
- Modify: `src/courses/registry.ts`
- Modify: `src/courses/_course-template/index.ts`
- Modify: `src/platform/pages/HomePage.tsx`
- Modify: `src/platform/version.ts`

- [ ] **Step 1: Author 2 complete UET 90-minute Final Exams in `exams.ts`**
- `MAT1052-DE01` ("Đề thi thử Cuối kỳ Số 01 · Cấu trúc chuẩn CLO 20-20-40-20"): 12 MCQ (4.0 pts, spanning CLO1–CLO4) + 3 structured Written problems (6.0 pts: Câu 1 Bayes/Biến ngẫu nhiên [2.0đ], Câu 2 Ước lượng CI + Kiểm định $t$ 1 mẫu/ghép cặp [2.5đ], Câu 3 $\chi^2$ Độc lập / Hồi quy & Thiết kế thí nghiệm [1.5đ]) totaling exact **10.00 points**.
- `MAT1052-DE02` ("Đề thi thử Cuối kỳ Số 02 · Tổng hợp Tình huống & Bẫy Tự luận"): 12 MCQ (4.0 pts) + 3 structured Written problems (6.0 pts: Câu 1 Phân phối Nhị thức/Chuẩn + CLT [2.0đ], Câu 2 Kiểm định 2 mẫu & $p$-value/cỡ mẫu [2.5đ], Câu 3 Phân tích Bảng Kristen Gilbert / Quá khớp & Hồi quy đa biến [1.5đ]) totaling exact **10.00 points**.

- [ ] **Step 2: Author `src/courses/mat1052-probability/index.ts` and register in `src/courses/registry.ts`**
- Define `MAT1052_COURSE: CourseManifest` with `id: 'mat1052'`, `code: 'UET · MAT1052'`, `status: 'active'`, 4 `labs` (`lab-stats-descriptive`, `lab-stats-bayes`, `lab-stats-distribution`, `lab-stats-inference`), 4 CLO-grouped `formulaSections` (descriptive/regression, probability/Bayes, distributions/CLT, CI/hypothesis tests/experimental design), `modules`, and `exams`.
- Update `src/courses/registry.ts` to replace `MAT1052_PREVIEW_COURSE` with `MAT1052_COURSE`.
- Update `HomePage.tsx` footer button for `MAT1052` to navigate directly to `mat1052` Learn view.
- Bump `src/platform/version.ts` to `'Beta v1.4'` and document both `MAT1052` + `ADHD Focus Core`.

---

### Task 18: Extend Integrity & Integration Tests

**Files:**
- Modify: `src/curriculum/curriculumIntegrity.test.ts`
- Modify: `src/platform/platformApp.test.tsx`

- [ ] **Step 1: Add `MAT1052` curriculum + exam assertions to `src/curriculum/curriculumIntegrity.test.ts`**
- Assert `MAT1052_COURSE.modules` has `6` modules and `27` lessons, every `lesson.id` and `step.id` across `ALL_COURSES` is globally unique, every text field passes `hasBalancedMathDelimiters`, every `NumericStepChallenge` has positive `tolerance` and non-empty `solutionLatex`, and every `MAT1052` exam totals `10.0` points (`mcq + written`).

- [ ] **Step 2: Add `MAT1052` + Focus Mode end-to-end UI tests to `src/platform/platformApp.test.tsx`**
- Switch course from `IS2099` to `MAT1052` -> verify Learn page opens Lesson `1.1`, `ReferenceDrawer` shows `MAT1052` formulas + $Z/t$ table, Focus Mode (`Alt+F`) hides `FloatingGlassDock` and collapses completed steps, Sprint Timer renders `15:00`, Labs page switches cleanly between all 4 statistical workbenches, and Exam Arena loads `MAT1052-DE01`.

- [ ] **Step 3: Run full test suite, typecheck, and production build**

Run:
```powershell
npx vitest run && npm run typecheck && npm run build
```
Expected: All test files & tests PASS, `0` TS errors, Vite production bundle succeeds cleanly.

---

### Task 19: Live Headless Browser QA (`desktop 1440x900 Light/Dark` + `mobile 390x844`) & Production Deploy (`Beta v1.4`)

- [ ] **Step 1: Start local production preview & inspect via `browser` subagent**
- Run `npm run preview -- --port 4173 --strictPort` as daemon or background task.
- Verify interactive flows visually across Home (course shelf shows `UET · MAT1052` active badge), Learn (`MAT1052` lesson + Focus Tunnel Mode `Alt+F` + Predict-Then-Reveal + NumericStepChallenger + ReferenceDrawer $Z/t$ table), Labs (all 4 stats workbenches rendering SVGs with 0 console errors), Dashboard (Single-Next-Action spotlight), and Exam Arena (`MAT1052-DE01`).
- Inspect `mobile 390x844` for zero horizontal overflow and responsive tab switching (`Bài giảng dẫn dắt` $\leftrightarrow$ `Bàn thực hành`).

- [ ] **Step 2: Commit cleanly (excluding `materials/` PDFs) & deploy to Vercel**
- Ensure `.vercelignore` and `.gitignore` cleanly ignore raw PDF/CSV binaries if unintended, commit all source & test files to `main`, push to `origin main`, and inspect live Vercel URL via `browser` subagent (zero 404s, zero runtime errors).
