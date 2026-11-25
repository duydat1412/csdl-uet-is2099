# STUDYHUB · `UET · MAT1052` (Xác suất Thống kê) & ADHD Focus Core — Design Spec

**Date:** 2026-11-25  
**Target Version:** `Beta v1.4`  
**Course:** `UET · MAT1052 — Xác suất thống kê` (Khoa CNTT — ĐH Công nghệ, ĐHQGHN)  
**Primary Goal:** Maximize student mastery and final-exam readiness (`60%` course grade across **MCQ + Written** problems) over all 15 weeks (`Tuan0.pdf`–`Tuan15.pdf` + `Filebaitap/`), using visual intuition-first interactive labs and an ADHD-friendly low-cognitive-load learning core.

---

## 1. Pedagogical Scope & Exam Alignment

Per [De_cuong_hoc_phan_MAT1052.pdf](../../../materials/X%C3%A1c%20su%E1%BA%A5t%20th%E1%BB%91ng%20k%C3%AA/De_cuong_hoc_phan_MAT1052.pdf) (pp. 27–31), the final exam tests four Learning Outcomes (CLOs) in **Multiple Choice + Written Free-Response** format:

- **CLO1 (`20%`):** Variable classification, numerical & graphical data summaries (`Mean / Median / IQR / SD`, `Histogram vs Bar chart vs Boxplot`, correlation & simple linear regression).
- **CLO2 (`20%`):** Probability foundations, conditional probability, independence vs mutual exclusivity, Bayes' theorem, discrete/continuous random variables, expectation/variance, Standard Normal $Z$, and Central Limit Theorem (CLT).
- **CLO3 (`40%` — highest exam weight):** Sampling distributions ($\text{SE}$), Bootstrap intervals, Confidence Intervals (mean/proportion), Hypothesis Testing ($H_0/H_1$, Type I/II errors, $p$-value, 1-sample & 2-sample $z/t$, proportion & $\chi^2$ goodness-of-fit/independence).
- **CLO4 (`20%`):** Experimental design, Causal inference vs confounding, Regression inference & Outlier leverage, Prediction error (`RMSE`), Overfitting (Train vs Test), and Logistic Regression metrics (`Confusion Matrix`, `Precision`, `Recall`, `Accuracy`).

### Design Boundaries (Scope Decisions)
1. **No heavy Python/R Pyodide runtime:** Students write final exams on paper (MCQ + hand-worked derivation/computation). We omit R/Python environment syntax drills (`1.2.4* Lập trình R`, `plotnine` coding syntax) while preserving **how to read and interpret** `plotnine` charts (`aes`, `geom`, faceting, distributions, regression plots).
2. **Compressing 1,200+ slides into 6 focused Modules (`27` Lessons):** Every lesson covers 3–5 progressive micro-steps (`≤ 120` words per step) following the inverted visual flow (**Phenomenon/Paradox → Manipulate Visual Lab → Core Formula & Exam Trap → Step-by-step `WorkedExampleCard` → Active Practice**).

---

## 2. Six-Module Curriculum Architecture (`src/courses/mat1052-probability/`)

Course directory: `src/courses/mat1052-probability/` registered in `src/courses/registry.ts` as an `'active'` `CourseManifest` (`id: 'mat1052'`, `code: 'UET · MAT1052'`, replacing `MAT1052_PREVIEW_COURSE`):

| Module | Source Coverage | Exam CLO | Lessons (`27` total) | Primary Interactive Focus |
| :--- | :--- | :--- | :--- | :--- |
| **Chặng 1: Khám phá & Tóm tắt Dữ liệu** | `Tuan0–3.pdf`, `Tuan1–3_filebaitap.pdf` | `CLO1 (20%)` | `1.1` Câu hỏi & Loại biến · `1.2` Bảng liên hợp & Tỷ lệ · `1.3` Trung tâm & Độ phân tán (`Mean/Median/IQR/SD`) · `1.4` Ngữ pháp Đồ họa (`Histogram/Boxplot/Bar`) | Descriptive & Outlier Explorer |
| **Chặng 2: Tương quan & Hồi quy Tuyến tính** | `Tuan4.pdf`, `Tuan14.pdf`, `Tuan4/14_filebaitap.pdf` | `CLO1 + CLO4` | `2.1` Biểu đồ phân tán & Hệ số tương quan $r$ · `2.2` Đường hồi quy OLS & $R^2$ · `2.3` Phần dư & Kiểm định độ dốc hồi quy · `2.4` Hồi quy đa biến & Ngoại lai đòn bẩy | Scatter, OLS & Outlier Leverage Lab |
| **Chặng 3: Nền tảng Xác suất & Định lý Bayes** | `Tuan5.pdf`, `Tuan5_filebaitap.pdf` | `CLO2 (20%)` | `3.1` Nghịch lý De Méré & Tiên đề Xác suất · `3.2` Xác suất có điều kiện & Độc lập vs Xung khắc · `3.3` Quy tắc Xác suất toàn phần & Cây xác suất · `3.4` Định lý Bayes & Cạm bẫy *Sally Clark* | Bayes Unit-Square Area Explorer |
| **Chặng 4: Biến ngẫu nhiên, Phân phối & CLT** | `Tuan6–7.pdf`, `Tuan6–7_filebaitap.pdf` | `CLO2 (20%)` | `4.1` Biến ngẫu nhiên rời rạc, $E[X]$ & $\operatorname{Var}(X)$ · `4.2` Bernoulli, Nhị thức & Siêu bội · `4.3` Poisson & Biến liên tục (Đều, Mũ) · `4.4` Phân phối Chuẩn & Chuẩn hóa $Z$ · `4.5` Tổng/Trung bình IID & Định lý Giới hạn Trung tâm | Distribution, Z-Score & CLT Simulator |
| **Chặng 5: Suy luận, Khoảng tin cậy & Kiểm định** | `Tuan8_on_giua_ky.pdf`, `Tuan9–11.pdf`, `Tuan9–11_filebaitap.pdf` | **`CLO3 (40%)`** | `5.1` Lấy mẫu ngẫu nhiên, Sai số & Phân phối mẫu ($\text{SE}$) · `5.2` Bootstrap 1.000 lần chọn lại · `5.3` Khoảng tin cậy cho Trung bình & Tỷ lệ · `5.4` Logic Kiểm định Giả thuyết ($H_0/H_1$, $p$-value, $\alpha, \beta$) · `5.5` Kiểm định $z/t$ 1 mẫu & 2 mẫu · `5.6` Kiểm định $\chi^2$ & Bẫy diễn giải thực tế | Bootstrap CI Catcher & Hypothesis $p$-Value Tester |
| **Chặng 6: Nhân quả, Quá khớp & Phân loại** | `Tuan12–15.pdf`, `Tuan12–15_filebaitap.pdf` | `CLO4 (20%)` | `6.1` Tương quan $\ne$ Nhân quả & Biến nhiễu (*Confounding*) · `6.2` Thiết kế Thí nghiệm Ngẫu nhiên & Kristen Gilbert · `6.3` Sai số dự đoán RMSE & Quá khớp (*Overfitting*) · `6.4` Hồi quy Logistic, Ma trận nhầm lẫn & Precision/Recall | Overfitting Curve & Confusion Matrix Lab |

---

## 3. Domain Math Engines & Interactive Labs (`src/domain/stats/`)

All mathematical computations live in pure, side-effect-free TypeScript modules under `src/domain/stats/`, reused seamlessly across `LearnPage`, `LabsPage`, and unit tests.

### 3.1 Engines
1. **`descriptiveEngine.ts`**:
   - Computes `mean`, `median`, quartiles (`Q1`, `Q3`, `IQR`), sample `variance`/`sd`, Pearson `r`, OLS regression (`slope`, `intercept`, `R2`, `rmse`, `residuals`), and point-leverage sensitivity when dragging or adding an outlier point.
   - Includes preset UET datasets extracted directly from `MAT1052`: *Tuan8 Response Latency (`[8, 9, 9, 10, 10, 11, 12, 31]`)*, *Kristen Gilbert shift-death summary* (`kristen_gilbert_reconstructed.csv` contingency summary), and *Tuan15 Polynomial Train/Test RMSE series*.
2. **`bayesEngine.ts`**:
   - Given `prior`, `sensitivity` ($P(+|B)$), and `falsePositive` ($P(+|\neg B)$), computes exact joint cells (`TP`, `FN`, `FP`, `TN`), marginal $P(+)$, and posterior $P(B|+)$ / $P(B|-)$, plus deterministic seeded Monte Carlo trial sampler (`1x`, `100x`, `1000x`).
3. **`distributionEngine.ts`**:
   - Exact PMF/PDF/CDF helpers for `Binomial(n, p)`, `Poisson(λ)`, `Exponential(λ)`, `Normal(μ, σ)`, and `StudentT(df)` (via numerical Beta/Gamma approximation verified against standard statistical tables within `±0.001`).
   - Computes two-sided / one-sided normal & $t$ intervals, $p$-values, critical values (`z*`, `t*`), and seeded Bootstrap / Confidence Interval simulator (`100` sample intervals showing empirical capture rate near `(1 - α)`).

### 3.2 Reusable Workbenches & Types
Extend `src/domain/types.ts` and `src/platform/types.ts`:
- `LabToolDescriptor['engineKind']` adds `'stats-descriptive' | 'stats-bayes' | 'stats-distribution' | 'stats-inference'`.
- `WorkbenchPanelConfig['kind']` adds `'stats-descriptive' | 'stats-bayes' | 'stats-distribution' | 'stats-inference'`.
- New `NumericStepChallenge` inside `WorkbenchChallenge`:
  ```ts
  export interface NumericStepInputSpec {
    id: string;
    labelLatex: string;
    placeholder: string;
    expectedValue: number;
    tolerance: number;
    commonMistakeHint?: {
      nearValue: number;
      mistakeTolerance: number;
      explanation: string;
    };
  }

  export interface NumericStepChallenge {
    type: 'numeric-steps';
    prompt: string;
    inputs: NumericStepInputSpec[];
    hints: string[];
    solutionLatex: string;
  }
  ```
  Students type computed values for intermediate exam steps (e.g., $\text{SE}$, $z$ or $t$ statistic, margin of error $ME$). When an answer matches a configured `commonMistakeHint` (such as dividing by $n$ instead of $\sqrt{n}$, or forgetting the factor of $2$ in a two-tailed $p$-value), the UI gently diagnoses the exact mistake before moving to the next step.

### 3.3 Four Standalone Lab Workbenches (`src/components/workbench/`)
1. `DescriptiveStatsWorkbench.tsx`: Interactive SVG Dot/Boxplot/Histogram + Scatter plot where clicking on the SVG adds or moves an outlier point while updating `Mean`, `Median`, `r`, `y = a + bx`, and `R²` live. Also includes a Polynomial Degree Overfitting mode (`Train vs Test RMSE` toggle).
2. `BayesExplorerWorkbench.tsx`: Split **Unit-Square Area Diagram** (reactive rectangles colored for TP/FP/FN/TN) + **Probability Tree** + `Run 1 / 100 / 1000 Simulations` empirical bar counter.
3. `DistributionSimulatorWorkbench.tsx`: Distribution switcher (`Binomial`, `Poisson`, `Normal`, `Exponential`, `CLT Sampling`) with interactive parameter sliders, $Z$-threshold shade toggle (calculating $P(X \le x)$ or $P(a \le X \le b)$ live), and `Draw 1 / 100 / 1000 Samples` animated histogram overlay.
4. `InferenceCIWorkbench.tsx`: **Bootstrap / Confidence Interval Catcher** (simulates 50 intervals at chosen confidence level `90% / 95% / 99%`, counting captured vs missed intervals) + **Hypothesis Test $p$-Value Visualizer** (`H1: ≠ / > / <`, observed statistic slider, live $p$-value tail shading, and α = `0.05 / 0.01` decision).

Notice: `LabsPage.tsx` automatically hosts all 4 labs when `MAT1052` is the active course! If a step includes a `NumericStepChallenge`, `NumericStepChallenger.tsx` (embedded in `WorkbenchHost.tsx` right above/alongside the preset lab) grades the student's calculation steps cleanly.

---

## 4. Shared ADHD Focus Core (`src/platform/` Upgrades for All Courses)

To directly boost attention for learners with ADHD while making every STUDYHUB course calmer and clearer:

1. **Focus Tunnel Mode (`focusMode: boolean` in `hubStore.ts`):**
   - Triggered from a subtle button on `TopStudyBar` (`Tập trung`) or `Alt+F`.
   - When active inside `LearnPage`:
     - Collapses `FloatingGlassDock` and secondary top chrome, leaving a quiet single pill `"Thoát Chế độ Tập trung (Alt+F)"` + compact step indicator.
     - Automatically collapses previously completed steps in `MicroStepStream` into slim 1-line check headers (`Bước 1: Đã hoàn thành — Bấm để mở lại`) so the viewport presents **only the 1 current active step + 1 workbench**.
2. **"Đoán trước — Thấy sau" (*Predict-Then-Reveal*) Micro-Prompts:**
   - Optional `predictionPrompt?: { question: string; options: string[]; revealNote: string }` on `MicroStepSpec`.
   - Before reading the formal formula derivation, learners click 1 low-stakes prediction button (`30–60s` engagement hook). Any choice immediately reveals intuition without red penalty alerts.
3. **Gentle Error Coaching & Calm Visual Contrast:**
   - Soften wrong-answer banners inside `NumericStepChallenger` and `MicroStepStream` using warm Amber/Slate guidance (`var(--warning-bg)` + coaching hint) rather than jarring flashing error states. All animations respect `prefers-reduced-motion`.
4. **Single-Next-Action & Optional 15-Minute Sprint Timer:**
   - `DashboardPage` & `LearnPage` spotlight one deterministic *"Bước tiếp theo (~3 phút)"* button to eliminate decision paralysis.
   - `TopStudyBar` adds an unobtrusive opt-in `15:00` countdown pill (`Sprint 15p`) using clean `setInterval` pause/reset state without intrusive popups.
5. **Course-Aware `ReferenceDrawer` + $Z / t$ Statistical Lookup Table (`src/components/layout/ReferenceDrawer.tsx`):**
   - Refactors `ReferenceDrawer` to read `activeCourse.formulaSections` cleanly for any course (preserving `IS2099`'s 4 detailed UET database tabs when `IS2099` is active).
   - For `MAT1052`, automatically includes a compact interactive **Bảng tra $Z$ & phân vị $t_{df}$ ($\alpha/2 = 0.05, 0.025, 0.005$)** tab so students have exact exam constants on hand during self-study.

---

## 5. Final Exam Arena (`src/courses/mat1052-probability/exams.ts`)

Two complete **90-minute timed exam papers** matching UET `MAT1052` rubric (`20% CLO1 · 20% CLO2 · 40% CLO3 · 20% CLO4`):

- **Đề số 01 — Đề thi thử Cuối kỳ Tổng hợp Chuẩn Cấu trúc UET (`MAT1052-01`)**:
  - **Phần I (`3.0 điểm` · 6 câu Trắc nghiệm phân loại)**: Variable types / Median vs Mean sensitivity, Correlation vs Causation (`confounding`), Bayes base-rate trap, Normal standardization, CI width vs $\sqrt{n}$, $p$-value interpretation trap & Overfitting RMSE curve.
  - **Phần II (`7.0 điểm` · 4 bài Tự luận có biểu điểm chi tiết & lời giải LaTeX từng bước)**:
    1. Descriptive statistics & linear regression interpretation (`1.5đ`).
    2. Conditional probability, Bayes theorem & discrete random variable $E[X], \operatorname{Var}(X)$ (`1.5đ`).
    3. Confidence interval + 1-sample / 2-sample hypothesis test with full $H_0/H_1$, test statistic, $p$-value/critical comparison, and contextual conclusion (`2.5đ`).
    4. Causal confounding analysis OR Logistic Confusion Matrix (`Accuracy / Precision / Recall`) + Train/Test Overfitting diagnostics (`1.5đ`).
- **Đề số 02 — Đề Chuyên sâu Suy luận & Bẫy Thống kê (`MAT1052-02`)**: Focuses heavily on Poisson/Binomial-Normal approximation, paired vs 2-sample $t$-test, $\chi^2$ independence test (`Kristen Gilbert` contingency table style), Bootstrap interpretation, and Regression inference (`t = b₁ / SE`).

---

## 6. Automated Verification & Simulated User QA Suite

To eliminate manual testing burden for the user, every layer is verified automatically:

1. **Deterministic Math Unit Tests (`src/domain/stats/statsEngines.test.ts`):** Verify descriptive stats, OLS regression + outlier leverage updates, Bayes posteriors matching textbook answers, Binomial/Poisson/Normal/Student-$t$ CDF/quantiles within `±0.001`, CI capture behavior, and two-tailed $p$-value outputs.
2. **All-Course Curriculum Integrity Audit (`curriculumIntegrity.test.ts`):** Scan every lesson, callout, worked example, prediction prompt, numeric challenge, and exam paper across both `IS2099` and `MAT1052` for balanced `$` / `$$` KaTeX delimiters, valid expected values/answers, and zero raw Markdown leakage.
3. **Interactive Integration Tests (`src/platform/platformApp.test.tsx` & `workbench.test.tsx`):** Verify switching `IS2099` ↔ `MAT1052`, enabling Focus Tunnel Mode (`Alt+F` / button), running simulations across all 4 stats workbenches, checking `NumericStepChallenge` common-mistake coaching & exact tolerance pass, toggling `Predict-Then-Reveal`, opening the $Z/t$ reference drawer, and grading MCQ + toggling written solutions in Exam Arena.
4. **Full Build & Live Chromium Browser QA:** Run `npx vitest run && npm run typecheck && npm run build`, then run a headless Chromium walkthrough across `1440x900` (Light & Dark) and `390x844` (Mobile) clicking through `MAT1052` lessons, Focus Mode, Labs, $Z/t$ Reference Drawer, and Exam Arena with `0` console/page errors and `0` horizontal overflow before pushing to `main` and verifying live Vercel HTTP `200`.
