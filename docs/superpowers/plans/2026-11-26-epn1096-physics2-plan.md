# EPN1096 Physics II Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrate VLĐC2 into STUDYHUB Beta v1.6 with 6 chặng × 4 bài, 4 workbenches and 2 fully written mock papers.

**Architecture:** Four pure TypeScript solvers return structured results to common Learn/Labs panels. The course manifest owns presets, references and assessment content. The existing Exam Arena and progress bridge handle written exams and completion.

**Tech Stack:** TypeScript, React, Vite, Tailwind CSS, lucide-react, RichText/KaTeX, Vitest, React Testing Library, Chromium.

**Spec:** [2026-11-26-epn1096-physics2-design.md](../specs/2026-11-26-epn1096-physics2-design.md)

## Global Constraints

- Read [studyhub-lesson-design](../../../.agents/skills/studyhub-lesson-design/SKILL.md), `AGENTS.md` and `dir-tree.md` before authoring. Render scanned pages before using values/diagrams. Record independently checked inputs and answers.
- Preserve `IS2099 7/31`, `MAT1052 6/27` and `INT2210 7/24`. Activate `epn1096` only through the registry. Use course-neutral shared UI, existing progress, written exams and `NumericStepChallenge`.
- Use SI internally, documented angle units, bounded plots and finite results. Apply the repo's RichText, escaping, `--coach-*` and responsive conventions.
- `NumericStepChallenge.solutionLatex` is one delimiter-free KaTeX expression. Put prose in `solutionSummary`. A physics lesson panel requires a matching `physicsPreset` and opens its `input.model`. Free-play Labs may supply a default. Use an independent challenge or neutral state for lessons whose practice has no matching model.
- Every lesson has at least 3 distinct steps and a worked example. Each mock paper has `90 phút, 6 câu, 10.0 điểm, 0 trắc nghiệm`. Keep `materials/` outside Git and deploy.
- Run `npm run typecheck; npx vitest run; npm run build`, checking each exit code, plus `git diff --check`. Verify Chromium `1440×900` Light/Dark and `390×844`. Stage explicit task files and update `dir-tree.md` with file additions. Commit task slices on the chosen implementation branch. Push and deploy when authorized.

## Review Focus

- Opposite-position charges cancel field while their potentials add. A coincident nonzero charge is singular — Task 2.
- Ideal zero-impedance resonance must report a boundary before dividing — Task 3.
- Flipping charge sign flips magnetic force. Zero field leaves finite kinematics — Task 4.
- The exact Snell critical ray is tangent. Just beyond it there is no refracted ray — Task 5.
- Real App completion increments once despite re-submission and reload — Task 10.

---

## File map

| Tasks | Files and ownership |
| --- | --- |
| 1 | `src/domain/physics/types.ts`, `src/domain/types.ts` and `src/platform/types.ts` own solver and preset contracts. |
| 2–5 | `src/domain/physics/{electrostatics,circuits,electromagnetism,optics}.ts` with `physicsSolvers.test.ts`, and their four React workbenches in `src/components/workbench/`. One dispatcher, `PhysicsWorkbenchPanel.tsx`, is used by Learn and Labs. |
| 6–8 | `src/courses/epn1096-physics2/` holds the manifest, presets, six modules and references. `src/curriculum/curriculumIntegrity.test.ts` covers content. |
| 9–10 | Course `exams.ts`, `src/courses/registry.ts`, `src/platform/platformApp.test.tsx` and release metadata in `src/platform/version.ts`, `index.html` and `AGENTS.md`. |

Keep the course unregistered through Tasks 1–9. Every task ends with a testable change and a commit under the executor's workflow.

### Task 1 · Contract for reproducible solvers

**Files:** Create `src/domain/physics/types.ts` and `src/domain/physics/physicsSolvers.test.ts`. Modify `src/domain/types.ts` and `src/platform/types.ts`.

**Interfaces:** Export `PhysicsKind = 'physics-electrostatics' | 'physics-circuits' | 'physics-electromagnetism' | 'physics-optics'`, `PhysicsStep = Readonly<{ label: string; markdownLatex: string }>` and `PhysicsResult<T> = { status: 'ok'; result: T; steps: readonly PhysicsStep[] } | { status: 'invalid'; code: 'non-finite' | 'out-of-range' | 'singular'; message: string }`. Define `PhysicsPreset` as a kind-discriminated union of `{ kind, input }` with the four solver inputs below. Extend `WorkbenchPanelConfig.kind` and `LabToolDescriptor.engineKind` and add `physicsPreset?: PhysicsPreset` to both.

- [ ] **Write red** `defines common SI constants`. Assert `expect(PHYSICS_CONSTANTS.c).toBe(299792458)`, `expect(PHYSICS_CONSTANTS.k).toBe(8.9875517923e9)` and `expect(PHYSICS_CONSTANTS.e).toBe(1.602176634e-19)`.
- [ ] Run `npx vitest run src/domain/physics/physicsSolvers.test.ts`. Expect a missing module or export.
- [ ] Export readonly `PHYSICS_CONSTANTS = { c, k, e, h, mu0, epsilon0 }`. Use `h=6.62607015e-34`, `epsilon0=1/(4πk)` and `mu0=1/(epsilon0*c²)`. Define the model inputs listed in Tasks 2–5. Modeled numeric fields are numbers, input properties and collections readonly, and model results carry the same discriminant.
- [ ] Run targeted tests and `npm run typecheck`. Commit the solver contract and file map.

### Task 2 · Điện tĩnh and shared Physics Lab panel

**Files:** Create `src/domain/physics/electrostatics.ts`, `src/components/workbench/PhysicsElectrostaticsWorkbench.tsx` and `PhysicsWorkbenchPanel.tsx`. Extend `physicsSolvers.test.ts`, `src/components/workbench/workbench.test.tsx`, `WorkbenchHost.tsx` and `src/platform/pages/LabsPage.tsx`.

**Interfaces:** `solveElectrostatics(input: ElectrostaticsInput): PhysicsResult<ElectrostaticsOutput>`. Models below use `model`:

- `point-charges` `{ xM, yM, charges: readonly { xM: number; yM: number; chargeC: number }[] }` → `{ exVm, eyVm, potentialV }`.
- `gauss-sphere` `{ radiusM, enclosedChargeC, sphericalSymmetry: boolean }` → `{ fluxNm2PerC, radialFieldVm: number | null }`.
- `dielectric` `{ c0F, initialV, kappa, held: 'charge' | 'voltage' }` → `{ capacitanceF, chargeC, voltageV, energyJ }`.
- `PhysicsWorkbenchPanelProps { kind: PhysicsKind; title: string; caption?: string; preset?: PhysicsPreset }`. Each matching workbench takes `title`, `caption?` and a typed `input?`.

- [ ] **Write red** `adds scalar potential when vector fields cancel`. For the spec input check `expect(out.exVm).toBeCloseTo(0)` and `expect(out.potentialV).toBeCloseTo(17.9751035846)`. Assert collocated nonzero charge gives `{status:'invalid',code:'singular'}`, ninth charge is rejected, and asymmetrical Gauss returns `radialFieldVm:null`. In dielectric cases require `20e-6` and `60e-6` coulombs at precision 10.
- [ ] Run `npx vitest run src/domain/physics/physicsSolvers.test.ts src/components/workbench/workbench.test.tsx`. Confirm the new cases fail.
- [ ] Implement vector and potential sums, `Q/epsilon0` flux and field only with spherical symmetry, and ideal capacitor energies. Require positive geometry and `kappa>=1`. Share one physics dispatcher across Learn/Labs. In Learn, require a matching preset and mount its exact model, including after navigating to another step. On an absent/mismatched lesson preset, use existing neutral/standalone challenge behavior. In Labs, use a kind-matching preset or the lab default. Keep the existing save/completion callbacks and prediction gate.
- [ ] Re-run targeted tests and typecheck. Test finite UI values with SI labels and singular-input feedback. Commit one working lab.

### Task 3 · Mạch DC/AC và quá độ

**Files:** Create `src/domain/physics/circuits.ts` and `src/components/workbench/PhysicsCircuitsWorkbench.tsx`. Extend dispatcher and tests from Task 2.

**Interfaces:** `solveCircuits(input: CircuitsInput): PhysicsResult<CircuitsOutput>`:

- `two-mesh` `{ leftOhm, rightOhm, sharedOhm, leftV, rightV }` → `{ leftA, rightA, sharedA, residualLeftV, residualRightV }`. Both loop currents are clockwise. Left/right resistance excludes the shared resistor. Shared current positive follows loop 1. A positive source value is a potential rise along its clockwise loop, so its positive terminal is above on the left outer branch and below on the right outer branch. Draw the source polarity from each value's sign.
- `rc` `{ resistanceOhm, capacitanceF, sourceV, initialV, timeS }` → `{ tauS, voltageV, currentA }`.
- `rl` `{ resistanceOhm, inductanceH, sourceV, initialA, timeS }` → `{ tauS, currentA, inductiveV }`.
- `series-rlc` `{ resistanceOhm, inductanceH, capacitanceF, frequencyHz, rmsV }` → `{ omegaRadS, xLOhm, xCOhm, impedanceOhm, voltagePhaseRad, rmsA, powerW }`. Phase is voltage relative to current.

- [ ] **Write red** `solves signed loop equations and RC/RLC boundaries`. Assert `expect([out.leftA,out.rightA,out.sharedA]).toEqual([2,1,1])` for 4/4/2 Ω and 10/2 V. With the right source flipped to `-4 V`, expect `[1.625,-0.125,1.75]` and both KVL residuals near zero. Require `singular` for 0/4/0 Ω. For spec RC expect `tauS=1, voltageV≈6.321205588`. For resonance expect `impedanceOhm≈10, rmsA≈2, powerW≈40` and `singular` with `R=0`. With `R=0, omega=200 rad/s` also test finite `Z≈15 Ω`, `I≈4/3 A` and `P=0 W`.
- [ ] Run the Task 2 targeted command and confirm red.
- [ ] Solve 2×2 with residuals using nonnegative resistances and reject determinant `leftOhm*rightOhm + sharedOhm*(leftOhm+rightOhm) <= 0` before division. RC/RL use `final+(initial-final)exp(-t/tau)` with positive passive parameters and `t>=0`. RLC requires `R>=0, L>0, C>0, f>0`. Compute `hypot(R, XL-XC)` and `atan2(XL-XC,R)`. Classify impedance at or below `max(R,XL,XC)*1e-12` as singular. Label phase/RMS and plot bounded samples.
- [ ] Repeat targeted tests and typecheck. Commit circuits lab.

### Task 4 · Từ trường, cảm ứng và sóng EM

**Files:** Create `src/domain/physics/electromagnetism.ts` and `src/components/workbench/PhysicsElectromagnetismWorkbench.tsx`. Extend dispatcher and tests.

**Interfaces:** `solveElectromagnetism(input: ElectromagnetismInput): PhysicsResult<ElectromagnetismOutput>`:

- `lorentz` `{ chargeC, massKg, vxMs, bzT }` → `{ forceYN, trajectory: 'curved'|'straight'|'stationary'; radiusM: number | null }`.
- `long-wire` `{ currentA, radiusM }` → `{ azimuthalFieldT }`.
- `faraday` `{ turns, initialFluxWb, finalFluxWb, durationS }` → `{ emfV }`; input flux is per turn through the same oriented normal.
- `plane-wave` `{ peakEVm }` → `{ peakBT, averageIntensityWm2 }`.

- [ ] **Write red** `retains Lorentz signs and finite zero-field motion`. Assert `forceYN≈3e-6` for the negative charge in spec and the reverse sign for positive charge. Expect `{trajectory:'straight',radiusM:null}` for `bzT=0,vxMs=3`, stationary if `vxMs=0`, and `emfV≈-3` for the Faraday fixture. For `peakEVm=299792458` check `peakBT≈1` and intensity against `epsilon0*c*peakE²/2`.
- [ ] Run Task 2 verification and confirm red.
- [ ] Implement `Fy=-q vx Bz` and strictly positive radius magnitude for curved paths, the cylindrical wire law, signed Faraday and vacuum wave intensity. Validate positive mass/wire distance/duration, integer positive turns and nonnegative peak field. Label axes, normal, force and sign conventions.
- [ ] Re-run targeted tests and typecheck. Commit EM lab.

### Task 5 · Quang học và ngưỡng quang điện

**Files:** Create `src/domain/physics/optics.ts` and `src/components/workbench/PhysicsOpticsWorkbench.tsx`. Extend dispatcher and tests.

**Interfaces:** `solveOptics(input: OpticsInput): PhysicsResult<OpticsOutput>`:

- `snell` `{ n1, n2, incidentRad }` → `{ regime:'refracted'|'total-internal-reflection'; refractedRad:number|null }`.
- `young` `{ wavelengthM, distanceM, separationM, order }` → `{ spacingM, brightPositionM }`, small angle.
- `thin-film` `{ firstIndex, filmIndex, lastIndex, thicknessM, vacuumWavelengthM }` → `{ phaseRad: number | null; reflectionReversals: 0|1|2|null; contrast:'defined'|'no-two-reflected-beams' }`. Normal incidence. Phase and reversal count are both null when one reflection is absent.
- `single-slit` `{ wavelengthM, widthM, distanceM, order }` → `{ positionM: number | null; regime:'finite'|'grazing'|'order-unavailable' }` for positive-integer dark-fringe order.
- `photoelectric` `{ photonJ, workFunctionJ }` → `{ emits:boolean; maxKineticJ:number|null; stoppingVoltageV:number|null }`.

- [ ] **Write red** `distinguishes refraction, diffraction and photon thresholds`. Expect `asin(1/1.5)` → `π/2` and `50°` → `null` for the spec indices. Young spacing `0.0024 m`. Slit expects `0.004000008 m` for the fixture, `{positionM:null,regime:'grazing'}` at `mλ/a=1`, `{positionM:null,regime:'order-unavailable'}` above 1 and `out-of-range` for `m=0`. Film `n=1/1.5/1, t=100nm, λ=600nm` expects one reversal and phase 0 after circular snap. Check a thickness perturbed slightly below the full turn still snaps, and an index-matched interface gives `phaseRad:null`. Photon `2eV<3eV` gives no emission and null energies; equality gives `{emits:true,maxKineticJ:0,stoppingVoltageV:0}` under the ideal model.
- [ ] Run Task 2 verification and confirm red.
- [ ] Implement sign/phase conventions and clamp Snell rounding at critical within `1e-12` in sine space. Normalize film phase to `[0,2π)` and snap within `1e-12 rad` of either end to zero. Treat an equal-index interface as missing its reflected beam. Slit uses `L*tan(asin(m*lambda/a))` only for ratio below 1. Represent grazing or unattainable order without a position. Photoelectric uses `photonJ>=workFunctionJ` for emission in the ideal model. Validate dimensions, indices and finite conversions. Show the regime and assumptions in the UI.
- [ ] Re-run targeted tests and typecheck. Click through lab tabs to confirm preset/result pairing. Commit optics lab.

### Task 6 · Chặng 1–2, manifest and presets

**Files:** Create `src/courses/epn1096-physics2/{index,presets,module1-electrostatics,module2-dc-circuits}.ts`. Extend `src/curriculum/curriculumIntegrity.test.ts`.

**Interfaces:** Export `EPN1096_COURSE: CourseManifest` and `EPN1096_MODULE_1` / `EPN1096_MODULE_2` as `ModuleSpec`. Export `EPN_FIELD_SYMMETRY`, `EPN_DIELECTRIC_CHARGE`, `EPN_TWO_MESH` and `EPN_RC_CHARGE` as `PhysicsPreset` values based on spec fixtures. Use `id:'epn1096'`, `code:'UET · EPN1096'` and `title:'Vật lí đại cương 2'`. IDs follow `epn-m1`, `epn-l1-1`, `epn-l1-1-s1`.

- [ ] **Write red** `authors eight source-backed electrostatics and DC lessons`. Assert `modules.slice(0,2).map(m=>m.lessons.length)` equals `[4,4]`. Require three different step roles, a worked example per lesson and the preset/model match for every attached panel. For the potential challenge use `targetValue:17.98` and `tolerance:0.00495` in volts. Assert acceptance of `17.98` and `17.9751`, rejection of `17.97` and `17.99`, and specific feedback for `18` (rounded Coulomb constant) and `0` (confused scalar potential with vector cancellation).
- [ ] Run `npx vitest run src/curriculum/curriculumIntegrity.test.ts -t 'authors eight source-backed'` and confirm red.
- [ ] Author 1.1–2.4 per spec and lesson skill. Include the two dielectric modes and a signed-loop practice with changed input. Write RC charging and discharging as distinct initial conditions of one model. Give the unregistered manifest the first two labs.
- [ ] Re-run targeted tests and typecheck. Commit the first eight lessons.

### Task 7 · Chặng 3–4 and electromagnetic reinforcement

**Files:** Create `src/courses/epn1096-physics2/{module3-magnetism-induction,module4-ac-em-waves}.ts`. Extend `presets.ts`, `index.ts` and curriculum integrity tests.

**Interfaces:** Export `EPN1096_MODULE_3` / `EPN1096_MODULE_4` as `ModuleSpec`, `EPN_LORENTZ`, `EPN_FARADAY` and `EPN_RLC_RESONANCE` as matching `PhysicsPreset` values.

- [ ] **Write red** `authors magnetism and AC lessons with signed answers`. Expect first four lesson counts `[4,4,4,4]`, Faraday target `-3 V` with `+3 V` trap, and series resonance `40 W`. Assert 3.3 has `predictionPrompt`, its preset and `revealAfterPrediction` on the same step.
- [ ] Run `npx vitest run src/curriculum/curriculumIntegrity.test.ts -t 'authors magnetism and AC'` and confirm red.
- [ ] Author 3.1–4.4 per spec and skill. Include right-hand rule/current orientation, Lenz, RL initial/final checks, RMS/peak, phasors, transformer assumptions and EM intensity/pressure. Add the third lab, and use the circuits solver for RLC.
- [ ] Re-run targeted tests and typecheck. Commit modules 3–4.

### Task 8 · Chặng 5–6 and reference drawer

**Files:** Create `src/courses/epn1096-physics2/{module5-optics,module6-modern-physics,references}.ts`. Extend `presets.ts`, `index.ts` and curriculum integrity tests.

**Interfaces:** Export `EPN1096_MODULE_5` / `EPN1096_MODULE_6` as `ModuleSpec`, `EPN1096_FORMULAS: FormulaSectionSpec[]` and `EPN1096_REFERENCE_TABS: ReferenceTabSpec[]`. Presets `EPN_YOUNG` and `EPN_DIFFRACTION` have kind `physics-optics`. Reference tab ID `units-and-formulas`.

- [ ] **Write red** `checks all 24 lessons and the diffraction input units`. Expect 24 unique lesson IDs, ≥72 unique steps, ≥1 worked example per lesson, four lab kinds and tab `Đổi đơn vị & Chọn công thức`. Check diffraction practice in mm accepts `4` and rejects `3`, `5.4` opens the slit model for the slit example, and `6.2` to `6.4` use standalone practice for their unsupported models. Check panel/preset kind equality across all lessons.
- [ ] Run `npx vitest run src/curriculum/curriculumIntegrity.test.ts -t 'checks all 24 lessons'` and confirm red.
- [ ] Author 5.1–6.4 per spec and skill. Include Snell normal, thin-film phase count, Rayleigh versus grating where applicable, quang điện threshold and eV conversion, Compton, de Broglie and uncertainty under their stated assumptions. Link solver presets only where implemented. Add optics lab and manifest reference sections for nm→m, µF→F, eV→J, peak→RMS and sign conventions.
- [ ] Repeat targeted tests and typecheck. Audit all lessons against source and spec by ID. Commit modules 5–6 and references.

### Task 9 · Hai đề 100% tự luận

**Files:** Create `src/courses/epn1096-physics2/exams.ts`. Modify the course `index.ts` and `src/curriculum/curriculumIntegrity.test.ts`.

**Interfaces:** Export `EPN1096_EXAMS: ExamPaperSpec[]`. Use `EPN1096-DE01` and `EPN1096-DE02` as both codes and IDs, subpart IDs like `EPN1096-DE01-q1-a` and `mcqQuestions: []`.

- [ ] **Write red** `checks written papers and recomputes reference answers`. Assert `[durationMinutes,mcqQuestions.length,writtenProblems.length]` equals `[90,0,6]` for both papers, point vector `[1.5,1.75,1.75,1.5,1.75,1.75]` and positive quarter-point subparts summing to each question's points. Pin the independently computed RC, Faraday, RLC and diffraction fixtures against displayed solutions and barem. Assert both titles/metadata label them as practice papers.
- [ ] Run `npx vitest run src/curriculum/curriculumIntegrity.test.ts -t 'checks written papers'` and confirm red.
- [ ] Write DE01/DE02 in spec order. Record adapted or original provenance, all SI conversions, sign conventions and valid alternatives. Split credit by independently selectable subparts so the UI matches barem. Give DE01 Q1 a `0.25`-point subpart for Task 10. Attach both papers and apply existing LaTeX and control-character checks to both prompts and solutions.
- [ ] Repeat targeted tests and typecheck. Commit both mock papers.

### Task 10 · Activate EPN1096 and verify release

**Files:** Modify `src/courses/registry.ts`, `src/platform/platformApp.test.tsx`, `src/curriculum/curriculumIntegrity.test.ts`, `src/platform/version.ts`, `index.html`, `AGENTS.md` and `dir-tree.md`.

**Interfaces:** `findCourseById('epn1096')` returns the active manifest with 6 modules, 24 lessons, 4 labs and 2 papers. `APP_VERSION` and HTML title expose `Beta v1.6` at release.

- [ ] **Write red** `launches VLDC2 and writes a single completion plus a written-only attempt` using real `App` and its progress callback. Navigate to or seed an unlocked EPN1096 numeric challenge, submit through `NumericStepChallenger` and assert persisted activity `[0,1,1,1]` across initial state, correct submit, repeat and reload/resubmit. Open all four labs, reference tab and DE01 from normal routes. Scope the `Tự chấm +0.25đ` selector to the intended Q1 subpart. Assert the stored attempt has `{courseId:'epn1096',mcqScore:0,mcqTotal:0,writtenTotal:10,selfWrittenPoints:0.25}`. Assert Dashboard `TL: 0.25/10đ`, no MCQ row and exact active inventory `{is2099:[7,31],mat1052:[6,27],int2210:[7,24],epn1096:[6,24]}`.
- [ ] Run `npx vitest run src/platform/platformApp.test.tsx src/curriculum/curriculumIntegrity.test.ts` and confirm red for missing activation.
- [ ] Insert `EPN1096_COURSE` after `INT2210_COURSE` and before `COURSE_TEMPLATE_MANIFEST`, preserving prior course order. Update the existing exact-inventory assertion in `curriculumIntegrity.test.ts` to include the fourth active course. In the new App test select courses by accessible name within their card instead of array index. Keep prior quiz, trace and numeric coverage, including the INT2210 activity test. Record pending review until release.
- [ ] Run the full release commands. In Chromium check `1440×900` Light/Dark and `390×844` across Learn, Labs, Exam and Dashboard. Check prediction reveal, completion/reload, written history and old-course smoke flows. Require no page-level horizontal overflow, new JS errors or visible KaTeX errors. Check workbench units and signed error feedback in the browser.
- [ ] At release synchronize `APP_VERSION`, `<title>` and changelog with actual release date and `6/24/4/2` counts. Re-run the final checks, review explicitly staged files and commit. Verify remote SHA and production title after authorized deployment before recording shipped.

## Prompt bàn giao Antigravity

> Tiếp tục VLĐC2 EPN1096 trong STUDYHUB. Đọc AGENTS.md, dir-tree.md, docs/superpowers/specs/2026-11-26-epn1096-physics2-design.md, docs/superpowers/plans/2026-11-26-epn1096-physics2-plan.md và .agents/skills/studyhub-lesson-design/SKILL.md. Dùng skill đó để soạn bài và barem, bắt đầu từ task đầu chưa hoàn thành. Render trang scan có dữ kiện/hình, giải độc lập trước khi chốt đáp án, và test luồng App thật. Giữ nguyên phần đã phát hành. Báo kết quả code, 24 bài, 2 đề, test và Chromium. Chờ yêu cầu phát hành trước khi push/deploy.
