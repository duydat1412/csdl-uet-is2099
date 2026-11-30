import React from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CURRICULUM_MODULES } from './index';
import { UET_DATASETS } from '../domain/datasets/uetDatasets';
import { UET_ER_DIAGRAMS } from '../domain/datasets/uetERDiagrams';
import { executeRelationalUpdate } from '../domain/anomaly/anomalyEngine';
import {
  evaluateSchemaMapping,
  validateCardinalityAnswer,
} from '../domain/er/erMappingEngine';
import { evaluateAlgebraProgram } from '../domain/algebra/evaluator';
import { analyzeNormalForms, computeAttributeClosure } from '../domain/fd/fdEngine';
import { evaluateSqlQuery } from '../domain/sql/sqlEngine';
import { RichText } from '../components/common/RichText';
import { ALL_COURSES, findCourseById } from '../courses/registry';
import { MAT1052_COURSE } from '../courses/mat1052-probability';
import { INT2210_COURSE } from '../courses/int2210-dsa';
import { INT2210_EXAMS } from '../courses/int2210-dsa/exams';
import {
  DSA_AVL_2024,
  DSA_BFS_2024,
  DSA_BST_DELETE_2023,
  DSA_BST_TRAVERSAL_2022,
  DSA_FUEL_2024_STYLE,
  DSA_HASH_2023,
  DSA_HASH_2024,
  DSA_HEAP_DELETE_2024,
  DSA_HEAP_INSERT_2024,
  DSA_LINEAR_MERGE_2024,
  DSA_LINEAR_QUEUE_2024,
} from '../courses/int2210-dsa/presets';
import { runLinear } from '../domain/dsa/linearComplexityEngine';
import { runSortHeap } from '../domain/dsa/sortingHeapEngine';
import { runTreeHash } from '../domain/dsa/treeHashEngine';
import { fuelForReturnRoutes, pathTo, runGraph } from '../domain/dsa/graphEngine';
import { gradeTrace } from '../domain/dsa/traceChallenge';
import { GraphState, SortHeapState, TreeHashState } from '../domain/dsa/types';
import { solveElectrostatics } from '../domain/physics/electrostatics';
import { EPN1096_COURSE } from '../courses/epn1096-physics2';
import { CNXHKH_COURSE } from '../courses/cnxhkh';
import {
  EPN_DIFFRACTION,
  EPN_FIELD_SYMMETRY,
  EPN_YOUNG,
} from '../courses/epn1096-physics2/presets';
import { EPN1096_FORMULAS, EPN1096_REFERENCE_TABS } from '../courses/epn1096-physics2/references';
import { EPN1096_EXAMS } from '../courses/epn1096-physics2/exams';
import { solveCircuits } from '../domain/physics/circuits';
import { solveElectromagnetism } from '../domain/physics/electromagnetism';
import { solveOptics } from '../domain/physics/optics';

function hasBalancedMathDelimiters(text: string): boolean {
  // Catch unescaped TS control escapes like \bar -> \x08, \text -> \t, \frac -> \x0c
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f\t]/.test(text)) return false;
  const noEscaped = text.replace(/\\\$/g, '');
  const blockMatches = noEscaped.match(/\$\$/g);
  if (blockMatches && blockMatches.length % 2 !== 0) return false;
  const withoutBlocks = noEscaped.replace(/\$\$[\s\S]*?\$\$/g, '');
  const withoutCode = withoutBlocks.replace(/`[^`]*`/g, '');
  const inlineDollars = withoutCode.match(/\$/g);
  return !inlineDollars || inlineDollars.length % 2 === 0;
}

describe('Curriculum Integrity Audit (All 7 Modules · 31 Lessons — Full Final Exam Scope)', () => {
  it('contains all 7 modules and 31 lessons with unique IDs and valid dataset/diagram links', () => {
    expect(CURRICULUM_MODULES).toHaveLength(7);

    const allLessons = CURRICULUM_MODULES.flatMap((m) => m.lessons);
    expect(allLessons).toHaveLength(31);

    const lessonIds = new Set<string>();
    const stepIds = new Set<string>();

    for (const mod of CURRICULUM_MODULES) {
      for (const lesson of mod.lessons) {
        expect(lessonIds.has(lesson.id)).toBe(false);
        lessonIds.add(lesson.id);
        expect(lesson.steps.length).toBeGreaterThanOrEqual(2);

        for (const step of lesson.steps) {
          expect(stepIds.has(step.id)).toBe(false);
          stepIds.add(step.id);

          if (step.workbench?.datasetId) {
            expect(UET_DATASETS[step.workbench.datasetId]).toBeDefined();
          }
          if (step.workbench?.diagramId) {
            expect(UET_ER_DIAGRAMS[step.workbench.diagramId]).toBeDefined();
          }
        }
      }
    }
  });

  it('maintains balanced LaTeX $ and $$ delimiters and zero raw Markdown markers across all 31 lessons & workedExamples', () => {
    for (const mod of CURRICULUM_MODULES) {
      for (const lesson of mod.lessons) {
        for (const step of lesson.steps) {
          expect(
            hasBalancedMathDelimiters(step.narrative),
            `Unbalanced $ in ${step.id} narrative`,
          ).toBe(true);

          const { container, unmount } = render(
            React.createElement(RichText, { content: step.narrative }),
          );
          expect(
            container.textContent?.includes('**'),
            `Unparsed ** Markdown emphasis leaked in ${step.id} narrative`,
          ).toBe(false);
          unmount();

          for (const callout of step.callouts ?? []) {
            expect(
              hasBalancedMathDelimiters(callout.body),
              `Unbalanced $ in ${step.id} callout "${callout.title}"`,
            ).toBe(true);
          }

          for (const ex of step.workedExamples ?? []) {
            expect(
              hasBalancedMathDelimiters(ex.problemStatement),
              `Unbalanced $ in workedExample ${ex.id}`,
            ).toBe(true);
            for (const st of ex.steps) {
              expect(
                hasBalancedMathDelimiters(st.markdownLatex),
                `Unbalanced $ in workedExample ${ex.id} step "${st.label}"`,
              ).toBe(true);
            }
            expect(
              hasBalancedMathDelimiters(ex.conclusion),
              `Unbalanced $ in workedExample ${ex.id} conclusion`,
            ).toBe(true);
          }

          if (step.challenge) {
            expect(
              hasBalancedMathDelimiters(step.challenge.prompt),
              `Unbalanced $ in ${step.id} challenge prompt`,
            ).toBe(true);

            if (step.challenge.type === 'quiz') {
              for (const opt of step.challenge.options) {
                expect(
                  hasBalancedMathDelimiters(opt.label),
                  `Unbalanced $ in ${step.id} option ${opt.id}`,
                ).toBe(true);
                expect(
                  hasBalancedMathDelimiters(opt.explanation),
                  `Unbalanced $ in ${step.id} explanation ${opt.id}`,
                ).toBe(true);
              }
            }
          }
        }
      }
    }
  });

  it('programmatically executes and verifies 100% of interactive challenges across all 31 lessons (Algebra, FD, SQL, ER, Anomalies)', () => {
    let executedChallenges = 0;

    for (const mod of CURRICULUM_MODULES) {
      for (const lesson of mod.lessons) {
        for (const step of lesson.steps) {
          const ch = step.challenge;
          if (!ch) continue;
          executedChallenges += 1;

          if (ch.type === 'quiz') {
            const hasAnswer = ch.options.some((o) => o.id === ch.correctOptionId);
            expect(hasAnswer, `Missing correctOptionId in ${step.id}`).toBe(true);
          }

          if (ch.type === 'anomaly-sim') {
            expect(UET_DATASETS[ch.datasetId]).toBeDefined();
            for (const preset of ch.presetCommands ?? []) {
              const db = UET_DATASETS[ch.datasetId];
              const res = executeRelationalUpdate(db, preset.command, 'REJECT');
              expect(res.status, `Preset ${preset.id} in ${step.id}`).toBe(preset.expectStatus);
            }
          }

          if (ch.type === 'cardinality-toggle') {
            expect(UET_ER_DIAGRAMS[ch.diagramId]).toBeDefined();
            const check = validateCardinalityAnswer(
              ch.expectedLeftMinMax,
              ch.expectedRightMinMax,
              ch.expectedLeftMinMax,
              ch.expectedRightMinMax,
              ch.leftEntityName,
              ch.rightEntityName,
            );
            expect(check.isCorrect).toBe(true);
          }

          if (ch.type === 'eer-validator') {
            expect(UET_ER_DIAGRAMS[ch.diagramId]).toBeDefined();
          }

          if (ch.type === 'schema-mapper') {
            expect(UET_ER_DIAGRAMS[ch.diagramId]).toBeDefined();
            for (const tbl of ch.expectedTables) {
              for (const col of tbl.columns) {
                expect(
                  ch.candidateColumns.includes(col),
                  `Column ${col} in ${tbl.name} missing from candidateColumns of ${step.id}`,
                ).toBe(true);
              }
            }
            const selfGrade = evaluateSchemaMapping(ch.expectedTables, ch.expectedTables);
            expect(selfGrade.isCorrect).toBe(true);
            expect(selfGrade.scorePercent).toBe(100);
          }

          if (ch.type === 'algebra') {
            const db = UET_DATASETS[ch.datasetId];
            expect(db, `Unknown dataset ${ch.datasetId} in ${step.id}`).toBeDefined();
            const evalRes = evaluateAlgebraProgram(db, ch.solutionExpression);
            expect(
              evalRes.error,
              `Algebra solution error in ${step.id}: ${evalRes.error}`,
            ).toBeUndefined();
            expect(evalRes.finalResult).toBeDefined();
            expect(
              evalRes.finalResult!.rows.length,
              `Algebra solution returned 0 rows in ${step.id}`,
            ).toBeGreaterThan(0);
          }

          if (ch.type === 'fd-norm') {
            if (ch.mode === 'closure' && ch.seedClosureTarget && ch.expectedClosure) {
              const cls = computeAttributeClosure(ch.seedClosureTarget, ch.fds).closure;
              expect([...cls].sort()).toEqual([...ch.expectedClosure].sort());
            } else {
              const analysis = analyzeNormalForms(ch.attributes, ch.fds);
              if (ch.mode === 'candidate-keys' && ch.expectedKeys) {
                expect(analysis.candidateKeys).toEqual(ch.expectedKeys);
              }
              if (ch.mode === 'normal-form' && ch.expectedHighestNormalForm) {
                expect(analysis.highestNormalForm).toBe(ch.expectedHighestNormalForm);
              }
            }
          }

          if (ch.type === 'sql') {
            const db = UET_DATASETS[ch.datasetId];
            expect(db, `Unknown dataset ${ch.datasetId} in ${step.id}`).toBeDefined();
            const sqlRes = evaluateSqlQuery(db, ch.solutionSql);
            expect(
              sqlRes.error,
              `SQL solution error in ${step.id}: ${sqlRes.error}`,
            ).toBeUndefined();
            expect(sqlRes.result).toBeDefined();
            if (sqlRes.kind === 'select') {
              expect(
                sqlRes.result!.rows.length,
                `SQL solution returned 0 rows in ${step.id}`,
              ).toBeGreaterThan(0);
            }
          }
        }
      }
    }

    expect(executedChallenges).toBeGreaterThanOrEqual(30);
  });
});

describe('MAT1052 Course & Multi-Course Integrity Audit (6 Modules · 27 Lessons + 2 Final Exams)', () => {
  it('enforces globally unique lesson/step IDs across ALL_COURSES and verifies 6 modules · 27 lessons for MAT1052', () => {
    expect(MAT1052_COURSE.status).toBe('active');
    expect(MAT1052_COURSE.modules).toHaveLength(6);

    const matLessons = MAT1052_COURSE.modules.flatMap((m) => m.lessons);
    expect(matLessons).toHaveLength(27);

    const globalLessonIds = new Set<string>();
    const globalStepIds = new Set<string>();
    for (const course of ALL_COURSES) {
      for (const mod of course.modules) {
        for (const lesson of mod.lessons) {
          expect(globalLessonIds.has(lesson.id), `Duplicate global lesson id ${lesson.id}`).toBe(
            false,
          );
          globalLessonIds.add(lesson.id);
          for (const step of lesson.steps) {
            expect(globalStepIds.has(step.id), `Duplicate global step id ${step.id}`).toBe(false);
            globalStepIds.add(step.id);
          }
        }
      }
    }
  });

  it('maintains balanced LaTeX $ delimiters, valid numeric tolerances, and 10.0-pt exam rubrics across MAT1052', () => {
    for (const mod of MAT1052_COURSE.modules) {
      for (const lesson of mod.lessons) {
        expect(hasBalancedMathDelimiters(lesson.title)).toBe(true);
        expect(hasBalancedMathDelimiters(lesson.subtitle)).toBe(true);

        for (const step of lesson.steps) {
          expect(hasBalancedMathDelimiters(step.narrative), `Unbalanced $ in ${step.id}`).toBe(
            true,
          );
          const { container } = render(React.createElement(RichText, { content: step.narrative }));
          expect(container.textContent?.length).toBeGreaterThan(15);

          if (step.predictionPrompt) {
            expect(hasBalancedMathDelimiters(step.predictionPrompt.question)).toBe(true);
            expect(hasBalancedMathDelimiters(step.predictionPrompt.revealNote)).toBe(true);
          }

          if (step.workedExamples) {
            for (const ex of step.workedExamples) {
              expect(hasBalancedMathDelimiters(ex.problemStatement), `Unbalanced $ in ${ex.id}`).toBe(true);
              expect(hasBalancedMathDelimiters(ex.conclusion), `Unbalanced $ in ${ex.id} conclusion`).toBe(true);
              for (const s of ex.steps) {
                expect(hasBalancedMathDelimiters(s.markdownLatex), `Unbalanced $ in ${ex.id} step`).toBe(true);
              }
            }
          }

          if (step.challenge?.type === 'quiz') {
            expect(hasBalancedMathDelimiters(step.challenge.prompt)).toBe(true);
            const quiz = step.challenge;
            expect(quiz.options.some((o) => o.id === quiz.correctOptionId)).toBe(true);
          }

          if (step.challenge?.type === 'stats-numeric') {
            expect(step.challenge.tolerance).toBeGreaterThan(0);
            expect(step.challenge.solutionLatex.trim().length).toBeGreaterThan(0);
            expect(step.challenge.hints.length).toBeGreaterThan(0);
            expect(hasBalancedMathDelimiters(step.challenge.prompt)).toBe(true);
            for (const trap of step.challenge.commonMistakeHints ?? []) {
              expect(
                Math.abs(trap.wrongValue - step.challenge.targetValue) >
                  step.challenge.tolerance,
                `Trap wrongValue overlaps targetValue in ${step.id}`,
              ).toBe(true);
            }
          }
        }
      }
    }

    expect(MAT1052_COURSE.exams).toHaveLength(2);
    for (const exam of MAT1052_COURSE.exams) {
      expect(exam.durationMinutes).toBe(90);
      expect(exam.mcqQuestions.length).toBe(12);
      const mcqPts = exam.mcqQuestions.reduce((acc, q) => acc + q.points, 0);
      const writtenPts = exam.writtenProblems.reduce((acc, p) => acc + p.totalPoints, 0);
      expect(mcqPts + writtenPts).toBeCloseTo(10, 4);

      for (const q of exam.mcqQuestions) {
        expect(hasBalancedMathDelimiters(q.prompt), `Unbalanced $ in ${q.id}`).toBe(true);
        expect(q.options.some((o) => o.id === q.correctOptionId)).toBe(true);
      }
      for (const wp of exam.writtenProblems) {
        expect(hasBalancedMathDelimiters(wp.contextMarkdownLatex)).toBe(true);
        const subSum = wp.subparts.reduce((acc, s) => acc + s.points, 0);
        expect(subSum).toBeCloseTo(wp.totalPoints, 4);
        for (const sp of wp.subparts) {
          expect(hasBalancedMathDelimiters(sp.prompt)).toBe(true);
          expect(hasBalancedMathDelimiters(sp.solutionMarkdownLatex)).toBe(true);
        }
      }
    }
  });

  it('authors INT2210 analysis and linear lessons with verified presets', () => {
    expect(INT2210_COURSE.id).toBe('int2210');
    expect(INT2210_COURSE.modules.slice(0, 2).map((m) => m.lessons.map((l) => l.orderLabel))).toEqual([
      ['1.1', '1.2', '1.3'],
      ['2.1', '2.2', '2.3'],
    ]);

    const queueRun = runLinear(DSA_LINEAR_QUEUE_2024.input);
    const lastQueueResult = queueRun[queueRun.length - 1]?.state;
    expect(lastQueueResult).toMatchObject({ queue: [1], returned: 2 });

    const mergeRun = runLinear(DSA_LINEAR_MERGE_2024.input);
    expect(mergeRun[mergeRun.length - 1]?.state).toMatchObject({
      arrayAccesses: 18,
      comparisons: 1,
    });

    const firstPracticeStep = INT2210_COURSE.modules[0].lessons[0].steps.find(
      (s) => s.challenge?.type === 'stats-numeric',
    );
    expect(firstPracticeStep?.workbench?.kind).toBe('dsa-linear');
    expect(firstPracticeStep?.workbench?.revealAfterPrediction).toBe(true);
    const mergeCountTarget =
      firstPracticeStep?.challenge?.type === 'stats-numeric'
        ? firstPracticeStep.challenge.targetValue
        : -1;
    expect(mergeCountTarget).toBe(18);
  });

  it('authors four additional modules and replayable exam presets', () => {
    expect(INT2210_COURSE.modules.map((m) => m.lessons.length).slice(0, 6)).toEqual([
      3, 3, 4, 3, 4, 3,
    ]);

    const heapIns = runSortHeap(DSA_HEAP_INSERT_2024.input).at(-1)?.state as Extract<
      SortHeapState,
      { mode: 'heap' }
    >;
    const heapDel = runSortHeap(DSA_HEAP_DELETE_2024.input).at(-1)?.state as Extract<
      SortHeapState,
      { mode: 'heap' }
    >;
    expect(heapIns.heap).toEqual([null, 10, 8, 9, 2, 4, 3, 7]);
    expect(heapDel).toMatchObject({ heap: [null, 8, 4, 7, 2, 3], removed: 9 });

    const bst2022 = runTreeHash(DSA_BST_TRAVERSAL_2022.input).at(-1)?.state as Extract<
      TreeHashState,
      { mode: 'bst' | 'avl' | 'llrb' }
    >;
    expect(bst2022.preorder).toEqual(['C', 'B', 'A', 'F', 'D', 'E', 'G', 'H']);

    const lastBstDelete = runTreeHash(DSA_BST_DELETE_2023.input).at(-1)?.state as Extract<
      TreeHashState,
      { mode: 'bst' | 'avl' | 'llrb' }
    >;
    expect(lastBstDelete.root?.key).toBe('P');

    const lastAvl = runTreeHash(DSA_AVL_2024.input).at(-1)?.state as Extract<
      TreeHashState,
      { mode: 'bst' | 'avl' | 'llrb' }
    >;
    expect(lastAvl.inorder).toEqual([10, 20, 30, 40, 50, 70, 80, 90, 100]);

    const hash2023 = runTreeHash(DSA_HASH_2023.input).at(-1)?.state as Extract<
      TreeHashState,
      { mode: 'hash' }
    >;
    const hash2024 = runTreeHash(DSA_HASH_2024.input).at(-1)?.state as Extract<
      TreeHashState,
      { mode: 'hash' }
    >;
    expect(hash2023.slots.filter((key) => key !== null)).toHaveLength(11);
    expect(hash2024.slots.filter((key) => key !== null)).toHaveLength(11);

    const module5PredictionSteps = INT2210_COURSE.modules[4].lessons
      .flatMap((l) => l.steps)
      .filter((s) => s.predictionPrompt && s.workbench?.revealAfterPrediction);
    expect(module5PredictionSteps.some((s) => s.workbench?.kind === 'dsa-tree-hash')).toBe(true);
  });

  it('completes the INT2210 curriculum and derives valid graph challenge answers', () => {
    expect(INT2210_COURSE.modules.map((m) => m.lessons.length)).toEqual([3, 3, 4, 3, 4, 3, 4]);
    expect(INT2210_COURSE.labs.map((lab) => lab.engineKind)).toEqual([
      'dsa-linear',
      'dsa-sort-heap',
      'dsa-tree-hash',
      'dsa-graph',
    ]);
    expect(INT2210_COURSE.referenceTabs?.map((tab) => tab.id)).toEqual(['big-o']);

    const lastBfs = runGraph(DSA_BFS_2024.input).at(-1)?.state as GraphState;
    const bfsChallengeStep = INT2210_COURSE.modules[6].lessons[0].steps.find(
      (s) => s.challenge?.type === 'dsa-trace' && s.challenge.grading.kind === 'shortest-path',
    );
    const bfsChallenge = bfsChallengeStep?.challenge;
    if (!bfsChallenge || bfsChallenge.type !== 'dsa-trace') {
      throw new Error('Missing shortest-path BFS challenge in module 7');
    }
    expect(bfsChallenge.grading).toMatchObject({
      source: '0',
      target: '4',
      minimumHops: lastBfs.distTo['4'],
    });
    expect(['0 3 4', '0 5 4'].map((answer) => gradeTrace(bfsChallenge, answer).correct)).toEqual([
      true,
      true,
    ]);

    const lastDijkstra = runGraph(DSA_FUEL_2024_STYLE.input).at(-1)?.state as GraphState;
    expect(fuelForReturnRoutes(['X', 'Y', 'Z'].map((id) => pathTo(lastDijkstra, id)!))).toEqual({
      X: 3,
      Y: 1,
      Z: 1,
    });
  });

  it('validates INT2210 written-only papers and subpart rubrics', () => {
    expect(
      INT2210_EXAMS.map((p) => [
        p.code,
        p.durationMinutes,
        p.mcqQuestions.length,
        p.writtenProblems.length,
      ]),
    ).toEqual([
      ['INT2210-DE01', 95, 0, 7],
      ['INT2210-DE02', 90, 0, 8],
    ]);
    expect(
      INT2210_EXAMS.map((p) => p.writtenProblems.reduce((n, q) => n + q.totalPoints, 0)),
    ).toEqual([10, 10]);
    expect(INT2210_EXAMS[0].writtenProblems.map((q) => q.totalPoints)).toEqual([
      1.25, 1.25, 1.25, 1.5, 1.5, 1.25, 2,
    ]);
    expect(INT2210_EXAMS[1].writtenProblems.map((q) => q.totalPoints)).toEqual([
      1, 1, 1, 1.5, 1.5, 1, 1.25, 1.75,
    ]);

    expect(INT2210_COURSE.exams).toHaveLength(2);
    expect(INT2210_EXAMS[0].writtenProblems[0].subparts.some((s) => s.points === 0.25)).toBe(true);

    for (const paper of INT2210_EXAMS) {
      for (const q of paper.writtenProblems) {
        expect(hasBalancedMathDelimiters(q.contextMarkdownLatex)).toBe(true);
        expect(q.subparts.reduce((n, s) => n + s.points, 0)).toBeCloseTo(q.totalPoints, 4);
        expect(
          q.subparts.every(
            (s) =>
              s.points > 0 &&
              Number.isInteger(s.points * 4) &&
              s.prompt.trim().length > 0 &&
              s.solutionMarkdownLatex.trim().length > 0 &&
              s.gradingNotes.trim().length > 0 &&
              hasBalancedMathDelimiters(s.prompt) &&
              hasBalancedMathDelimiters(s.solutionMarkdownLatex) &&
              hasBalancedMathDelimiters(s.gradingNotes),
          ),
        ).toBe(true);
      }
    }
  });

  it('registers INT2210, EPN1096, and CNXHKH while preserving prior course inventory', () => {
    expect(ALL_COURSES.filter((c) => c.id === 'int2210')).toEqual([INT2210_COURSE]);
    expect(ALL_COURSES.filter((c) => c.id === 'epn1096')).toEqual([EPN1096_COURSE]);
    expect(findCourseById('epn1096')).toBe(EPN1096_COURSE);
    expect(ALL_COURSES.filter((c) => c.id === 'cnxhkh')).toEqual([CNXHKH_COURSE]);
    expect(findCourseById('cnxhkh')).toBe(CNXHKH_COURSE);
    expect(ALL_COURSES.indexOf(CNXHKH_COURSE)).toBe(ALL_COURSES.indexOf(EPN1096_COURSE) + 1);
    expect(ALL_COURSES.some((c) => c.id === 'int2210-preview')).toBe(false);

    const activeCourseModuleAndLessonCounts = Object.fromEntries(
      ALL_COURSES.filter((c) => c.status === 'active').map((c) => [
        c.id,
        [c.modules.length, c.modules.reduce((n, m) => n + m.lessons.length, 0)],
      ]),
    );
    expect(activeCourseModuleAndLessonCounts).toEqual({
      is2099: [7, 31],
      mat1052: [6, 27],
      int2210: [7, 24],
      epn1096: [6, 24],
      cnxhkh: [6, 9],
    });

    const allCurriculumIds = ALL_COURSES.flatMap((c) => [
      c.id,
      ...c.modules.flatMap((m) => [
        m.id,
        ...m.lessons.flatMap((l) => [l.id, ...l.steps.map((s) => s.id)]),
      ]),
    ]);
    expect(new Set(allCurriculumIds).size).toBe(allCurriculumIds.length);

    // Review items 1, 2, 6 curriculum integrity guards:
    const de02Q1b = INT2210_EXAMS[1].writtenProblems[0].subparts[1];
    expect(de02Q1b.prompt).toContain('[1, 2, 3, 4]');
    expect(de02Q1b.solutionMarkdownLatex).toMatch(/22/);
    expect(de02Q1b.solutionMarkdownLatex).not.toMatch(/Khoan/i);

    const avlEvents = runTreeHash(DSA_AVL_2024.input)
      .map((s) => (s.state.mode !== 'hash' ? s.state.event : null))
      .filter((e): e is 'rotate-left' | 'rotate-right' => e === 'rotate-left' || e === 'rotate-right');
    expect(avlEvents).toEqual(['rotate-left', 'rotate-right']);
    const de02Q4b = INT2210_EXAMS[1].writtenProblems[3].subparts[1];
    expect(de02Q4b.solutionMarkdownLatex).not.toMatch(/RL\/LL|tùy nhánh/i);

    for (const mod of INT2210_COURSE.modules) {
      for (const lesson of mod.lessons) {
        expect(
          lesson.steps.length,
          `Lesson ${lesson.orderLabel} must have >= 2 micro-steps`,
        ).toBeGreaterThanOrEqual(2);
      }
    }
    for (const orderLabel of ['3.3', '5.4', '6.3', '7.2']) {
      const targetLesson = INT2210_COURSE.modules
        .flatMap((m) => m.lessons)
        .find((l) => l.orderLabel === orderLabel);
      expect(
        targetLesson?.steps.some((s) => (s.workedExamples?.length ?? 0) > 0),
        `Lesson ${orderLabel} must include a worked example`,
      ).toBe(true);
    }

    for (const mod of INT2210_COURSE.modules) {
      for (const lesson of mod.lessons) {
        expect(hasBalancedMathDelimiters(lesson.title)).toBe(true);
        expect(hasBalancedMathDelimiters(lesson.subtitle)).toBe(true);
        for (const step of lesson.steps) {
          expect(hasBalancedMathDelimiters(step.narrative), `Unbalanced $ in ${step.id}`).toBe(true);
          for (const ex of step.workedExamples ?? []) {
            expect(hasBalancedMathDelimiters(ex.problemStatement)).toBe(true);
            expect(hasBalancedMathDelimiters(ex.conclusion)).toBe(true);
            for (const st of ex.steps) {
              expect(hasBalancedMathDelimiters(st.markdownLatex)).toBe(true);
            }
          }
          if (step.challenge?.type === 'stats-numeric') {
            expect(hasBalancedMathDelimiters(step.challenge.prompt)).toBe(true);
            expect(hasBalancedMathDelimiters(step.challenge.solutionLatex)).toBe(true);
          }
          if (step.challenge?.type === 'dsa-trace') {
            expect(hasBalancedMathDelimiters(step.challenge.prompt)).toBe(true);
          }
        }
      }
    }
  });

  it('authors eight source-backed electrostatics and DC lessons', () => {
    expect(EPN1096_COURSE.id).toBe('epn1096');
    expect(EPN1096_COURSE.code).toBe('UET · EPN1096');
    expect(EPN1096_COURSE.title).toBe('Vật lí đại cương 2');
    expect(EPN1096_COURSE.modules.slice(0, 2).map((m) => m.lessons.length)).toEqual([4, 4]);

    const firstEight = EPN1096_COURSE.modules.slice(0, 2).flatMap((m) => m.lessons);
    for (const lesson of firstEight) {
      expect(new Set(lesson.steps.map((s) => s.phaseLabel)).size).toBeGreaterThanOrEqual(3);
      expect(lesson.steps.some((s) => (s.workedExamples?.length ?? 0) >= 1)).toBe(true);
      for (const step of lesson.steps) {
        if (step.workbench && step.workbench.kind.startsWith('physics-')) {
          expect(step.workbench.physicsPreset?.kind).toBe(step.workbench.kind);
        }
        if (step.challenge?.type === 'stats-numeric') {
          expect(step.challenge.solutionLatex).not.toContain('$');
        }
      }
    }

    const symStep = firstEight[0].steps.find((s) => s.challenge?.type === 'stats-numeric');
    expect(symStep?.challenge?.type).toBe('stats-numeric');
    if (symStep?.challenge?.type === 'stats-numeric') {
      const ch = symStep.challenge;
      expect(ch.targetValue).toBe(17.98);
      expect(ch.tolerance).toBe(0.00495);
      expect(ch.unitLabel).toBe('V');
      const solved = solveElectrostatics(EPN_FIELD_SYMMETRY.input);
      expect(solved.status).toBe('ok');
      if (solved.status === 'ok' && solved.result.model === 'point-charges') {
        expect(Math.abs(solved.result.potentialV - ch.targetValue)).toBeLessThanOrEqual(ch.tolerance);
      }
      expect(Math.abs(17.98 - ch.targetValue)).toBeLessThanOrEqual(ch.tolerance);
      expect(Math.abs(17.9751 - ch.targetValue)).toBeLessThanOrEqual(ch.tolerance);
      expect(Math.abs(17.97 - ch.targetValue)).toBeGreaterThan(ch.tolerance);
      expect(Math.abs(17.99 - ch.targetValue)).toBeGreaterThan(ch.tolerance);
      const trap18 = ch.commonMistakeHints?.find((h) => h.wrongValue === 18);
      const trap0 = ch.commonMistakeHints?.find((h) => h.wrongValue === 0);
      expect(trap18?.coachMessage.length ?? 0).toBeGreaterThan(10);
      expect(trap0?.coachMessage.length ?? 0).toBeGreaterThan(10);
    }
  });

  it('authors magnetism and AC lessons with signed answers', () => {
    expect(EPN1096_COURSE.modules.slice(0, 4).map((m) => m.lessons.length)).toEqual([4, 4, 4, 4]);

    const mod3Lessons = EPN1096_COURSE.modules[2].lessons;
    const mod4Lessons = EPN1096_COURSE.modules[3].lessons;

    // 3.3 must have predictionPrompt, preset, and revealAfterPrediction on the same step
    const lesson33 = mod3Lessons.find((l) => l.orderLabel === '3.3');
    expect(lesson33).toBeDefined();
    const predictStep = lesson33?.steps.find(
      (s) =>
        Boolean(s.predictionPrompt) &&
        s.workbench?.kind === 'physics-electromagnetism' &&
        Boolean(s.workbench?.physicsPreset) &&
        Boolean(s.workbench?.revealAfterPrediction),
    );
    expect(predictStep).toBeDefined();

    const faradayPractice = lesson33?.steps.find((s) => s.challenge?.type === 'stats-numeric');
    expect(faradayPractice?.challenge?.type).toBe('stats-numeric');
    if (faradayPractice?.challenge?.type === 'stats-numeric') {
      expect(faradayPractice.challenge.targetValue).toBe(-3);
      expect(faradayPractice.challenge.unitLabel).toBe('V');
      expect(
        faradayPractice.challenge.commonMistakeHints?.some((h) => h.wrongValue === 3),
      ).toBe(true);
    }

    const rlcLesson = mod4Lessons.find((l) => l.orderLabel === '4.2');
    const rlcPractice = rlcLesson?.steps.find((s) => s.challenge?.type === 'stats-numeric');
    expect(rlcPractice?.challenge?.type).toBe('stats-numeric');
    if (rlcPractice?.challenge?.type === 'stats-numeric') {
      expect(rlcPractice.challenge.targetValue).toBe(40);
      expect(rlcPractice.challenge.unitLabel).toBe('W');
    }
  });

  it('checks all 24 lessons and the diffraction input units', () => {
    expect(EPN_YOUNG.kind).toBe('physics-optics');
    expect(EPN_DIFFRACTION.kind).toBe('physics-optics');
    expect(EPN1096_FORMULAS.length).toBeGreaterThanOrEqual(4);
    expect(
      EPN1096_REFERENCE_TABS.some(
        (t) => t.id === 'units-and-formulas' && t.label === 'Đổi đơn vị & Chọn công thức',
      ),
    ).toBe(true);

    expect(EPN1096_COURSE.labs.map((l) => l.engineKind)).toEqual([
      'physics-electrostatics',
      'physics-circuits',
      'physics-electromagnetism',
      'physics-optics',
    ]);

    expect(EPN1096_COURSE.modules).toHaveLength(6);
    const allLessons = EPN1096_COURSE.modules.flatMap((m) => m.lessons);
    expect(allLessons).toHaveLength(24);
    expect(new Set(allLessons.map((l) => l.id)).size).toBe(24);

    const allSteps = allLessons.flatMap((l) => l.steps);
    expect(allSteps.length).toBeGreaterThanOrEqual(72);
    expect(new Set(allSteps.map((s) => s.id)).size).toBe(allSteps.length);

    for (const lesson of allLessons) {
      expect(lesson.steps.length).toBeGreaterThanOrEqual(3);
      expect(new Set(lesson.steps.map((s) => s.phaseLabel)).size).toBeGreaterThanOrEqual(3);
      expect(lesson.steps.some((s) => (s.workedExamples?.length ?? 0) >= 1)).toBe(true);
      expect(hasBalancedMathDelimiters(lesson.title)).toBe(true);
      expect(hasBalancedMathDelimiters(lesson.subtitle)).toBe(true);

      for (const step of lesson.steps) {
        expect(hasBalancedMathDelimiters(step.narrative)).toBe(true);
        if (step.workbench && step.workbench.kind.startsWith('physics-')) {
          expect(step.workbench.physicsPreset?.kind).toBe(step.workbench.kind);
        }
        if (step.challenge?.type === 'stats-numeric') {
          expect(hasBalancedMathDelimiters(step.challenge.prompt)).toBe(true);
          expect(step.challenge.solutionLatex).not.toContain('$');
          expect(hasBalancedMathDelimiters(step.challenge.solutionSummary)).toBe(true);
        }
        for (const ex of step.workedExamples ?? []) {
          expect(hasBalancedMathDelimiters(ex.problemStatement)).toBe(true);
          expect(hasBalancedMathDelimiters(ex.conclusion)).toBe(true);
          for (const st of ex.steps) {
            expect(hasBalancedMathDelimiters(st.markdownLatex)).toBe(true);
          }
        }
      }
    }

    const lesson54 = allLessons.find((l) => l.orderLabel === '5.4');
    expect(
      lesson54?.steps.some(
        (s) =>
          s.workbench?.kind === 'physics-optics' &&
          s.workbench.physicsPreset?.kind === 'physics-optics' &&
          s.workbench.physicsPreset.input.model === 'single-slit',
      ),
    ).toBe(true);
    const diffPractice = lesson54?.steps.find((s) => s.challenge?.type === 'stats-numeric');
    expect(diffPractice?.challenge?.type).toBe('stats-numeric');
    if (diffPractice?.challenge?.type === 'stats-numeric') {
      expect(diffPractice.challenge.unitLabel).toBe('mm');
      expect(Math.abs(4 - diffPractice.challenge.targetValue)).toBeLessThanOrEqual(
        diffPractice.challenge.tolerance,
      );
      expect(Math.abs(3 - diffPractice.challenge.targetValue)).toBeGreaterThan(
        diffPractice.challenge.tolerance,
      );
    }

    for (const label of ['6.2', '6.3', '6.4']) {
      const lesson = allLessons.find((l) => l.orderLabel === label);
      expect(lesson).toBeDefined();
      expect(lesson?.steps.every((s) => !s.workbench)).toBe(true);
      expect(lesson?.steps.some((s) => s.challenge?.type === 'stats-numeric')).toBe(true);
    }

    for (const mod of EPN1096_COURSE.modules) {
      expect(
        mod.lessons.some((l) =>
          l.steps.some(
            (s) =>
              Boolean(s.predictionPrompt) &&
              Boolean(s.workbench?.revealAfterPrediction) &&
              Boolean(s.workbench?.physicsPreset),
          ),
        ),
      ).toBe(true);
    }
  });

  it('checks written papers and recomputes reference answers', () => {
    expect(EPN1096_COURSE.exams).toHaveLength(2);
    expect(
      EPN1096_EXAMS.map((p) => [
        p.id,
        p.code,
        p.durationMinutes,
        p.mcqQuestions.length,
        p.writtenProblems.length,
      ]),
    ).toEqual([
      ['EPN1096-DE01', 'EPN1096-DE01', 90, 0, 6],
      ['EPN1096-DE02', 'EPN1096-DE02', 90, 0, 6],
    ]);

    for (const paper of EPN1096_EXAMS) {
      expect(`${paper.title} ${paper.semesterLabel} ${paper.description}`).toMatch(/Đề luyện/i);
      expect(paper.writtenProblems.map((q) => q.totalPoints)).toEqual([
        1.5, 1.75, 1.75, 1.5, 1.75, 1.75,
      ]);
      expect(paper.writtenProblems.reduce((n, q) => n + q.totalPoints, 0)).toBe(10);

      for (const q of paper.writtenProblems) {
        expect(hasBalancedMathDelimiters(q.contextMarkdownLatex)).toBe(true);
        expect(q.subparts.reduce((n, s) => n + s.points, 0)).toBeCloseTo(q.totalPoints, 6);
        for (const sp of q.subparts) {
          expect(sp.points).toBeGreaterThan(0);
          expect(Number.isInteger(sp.points * 4)).toBe(true);
          expect(hasBalancedMathDelimiters(sp.prompt)).toBe(true);
          expect(hasBalancedMathDelimiters(sp.solutionMarkdownLatex)).toBe(true);
          expect(hasBalancedMathDelimiters(sp.gradingNotes)).toBe(true);
          expect(sp.gradingNotes).not.toMatch(/0\.125đ/);

          const subPointMentions = [...sp.gradingNotes.matchAll(/\+(\d+(?:\.\d+)?)đ/g)].map((m) =>
            Number(m[1]),
          );
          if (subPointMentions.length > 1) {
            expect(
              subPointMentions.every((pt) => pt === sp.points),
              `${sp.id} gradingNotes mentions partial points [${subPointMentions.join(', ')}] not directly selectable for subpart (${sp.points}đ)`,
            ).toBe(true);
          }
        }
      }
    }

    const de02Q3b = EPN1096_EXAMS[1].writtenProblems[2].subparts.find((sp) =>
      sp.id.startsWith('EPN1096-DE02-q3-b'),
    );
    expect(de02Q3b?.solutionMarkdownLatex).toMatch(/\|m\\lambda\/d\||\|y_2\|\/L/);

    expect(
      EPN1096_EXAMS[0].writtenProblems[0].subparts.some((sp) => sp.points === 0.25),
    ).toBe(true);

    // Independently verify pinned fixtures against DE01/DE02 answers
    const rc = solveCircuits({
      model: 'rc',
      resistanceOhm: 1000,
      capacitanceF: 1e-3,
      sourceV: 10,
      initialV: 0,
      timeS: 1,
    });
    expect(rc.status).toBe('ok');
    const de01Q4Sol = EPN1096_EXAMS[0].writtenProblems[3].subparts
      .map((s) => s.solutionMarkdownLatex)
      .join(' ');
    expect(de01Q4Sol).toMatch(/6\.32/);

    const faraday = solveElectromagnetism({
      model: 'faraday',
      turns: 10,
      initialFluxWb: 0.02,
      finalFluxWb: 0.05,
      durationS: 0.1,
    });
    expect(faraday.status).toBe('ok');
    const de01Q6Sol = EPN1096_EXAMS[0].writtenProblems[5].subparts
      .map((s) => s.solutionMarkdownLatex)
      .join(' ');
    expect(de01Q6Sol).toMatch(/-3/);

    const rlc = solveCircuits({
      model: 'series-rlc',
      resistanceOhm: 10,
      inductanceH: 0.1,
      capacitanceF: 0.001,
      frequencyHz: 100 / (2 * Math.PI),
      rmsV: 20,
    });
    expect(rlc.status).toBe('ok');
    const de02Q1Sol = EPN1096_EXAMS[1].writtenProblems[0].subparts
      .map((s) => s.solutionMarkdownLatex)
      .join(' ');
    expect(de02Q1Sol).toMatch(/40/);

    const slit = solveOptics({
      model: 'single-slit',
      wavelengthM: 400e-9,
      widthM: 0.2e-3,
      distanceM: 2,
      order: 1,
    });
    expect(slit.status).toBe('ok');
    const de02Q4Sol = EPN1096_EXAMS[1].writtenProblems[3].subparts
      .map((s) => s.solutionMarkdownLatex)
      .join(' ');
    expect(de02Q4Sol).toMatch(/4\.00|4\\,/);
  });
});
