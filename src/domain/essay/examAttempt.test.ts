import { describe, expect, it } from 'vitest';
import { CNXHKH_QUESTIONS } from '../../courses/cnxhkh/questions';
import {
  applyEssayEdit,
  closeEssayAttempt,
  computeEssayExamScore,
  drawTwoDistinctQuestionIds,
  EXAM_DURATION_MS,
  formatEssayExamScore,
  hydrateEssayAttempt,
  startEssayAttempt,
} from './examAttempt';

const NINE_IDS = CNXHKH_QUESTIONS.map((q) => q.id);

describe('examAttempt domain lifecycle and scoring', () => {
  it('draws two distinct IDs and can produce all 36 unordered pairs across 9 questions', () => {
    const seenPairs = new Set<string>();
    for (let i = 0; i < 9; i += 1) {
      for (let j = 0; j < 8; j += 1) {
        let step = 0;
        const rng = () => {
          const val = step === 0 ? (i + 0.1) / 9 : (j + 0.1) / 8;
          step += 1;
          return val;
        };
        const [a, b] = drawTwoDistinctQuestionIds(NINE_IDS, rng);
        expect(a).not.toBe(b);
        const sorted = [a, b].sort().join('+');
        seenPairs.add(sorted);
      }
    }
    expect(seenPairs.size).toBe(36);

    expect(() => drawTwoDistinctQuestionIds(['only-one'], () => 0)).toThrow();
    expect(() => drawTwoDistinctQuestionIds(['dup', 'dup'], () => 0)).toThrow();
  });

  it('sets 60-minute deadline, hydrates remaining time accurately, auto-closes at deadline, and locks edits on/after deadline', () => {
    let step = 0;
    const attempt = startEssayAttempt(
      NINE_IDS,
      'exam',
      1000,
      () => (step++ === 0 ? 0.01 : 0.02),
      'att-1',
    );
    expect(attempt.startedAtMs).toBe(1000);
    expect(attempt.deadlineAtMs).toBe(1000 + EXAM_DURATION_MS);
    expect(attempt.deadlineAtMs).toBe(3_601_000);

    const [q1, q2] = attempt.questionIds;
    const edited = applyEssayEdit(attempt, q1, 'Nội dung bài làm 1', 1_001_000);
    expect(edited.drafts[q1]).toBe('Nội dung bài làm 1');

    // Hydrate before deadline
    const beforeClose = hydrateEssayAttempt(edited, 2_001_000);
    expect(beforeClose.attempt.phase).toBe('writing');
    expect(beforeClose.remainingMs).toBe(1_600_000);

    // Edit strictly at deadline is ignored and closes at deadlineAtMs
    const editAtDeadline = applyEssayEdit(edited, q2, 'Không được nhận', 3_601_000);
    expect(editAtDeadline.phase).toBe('closed');
    expect(editAtDeadline.closedAtMs).toBe(3_601_000);
    expect(editAtDeadline.drafts[q2]).toBe('');

    // Repeated close keeps original drafts & closedAtMs intact
    const reClosed = closeEssayAttempt(editAtDeadline, 3_900_000);
    expect(reClosed.closedAtMs).toBe(3_601_000);
    expect(reClosed.drafts[q1]).toBe('Nội dung bài làm 1');

    // Hydrate after deadline while still marked writing auto-closes at recorded deadline
    const expired = hydrateEssayAttempt(edited, 5_000_000);
    expect(expired.attempt.phase).toBe('closed');
    expect(expired.attempt.closedAtMs).toBe(3_601_000);
    expect(expired.remainingMs).toBe(0);
  });

  it('computes exact /10 exam score from units and rounds half-up at 2 decimals from integer sum', () => {
    expect(computeEssayExamScore([{ totalUnits: 800 }, { totalUnits: 600 }])).toBe(7);
    expect(formatEssayExamScore(800 + 600)).toBe('7.00');

    expect(computeEssayExamScore([{ totalUnits: 201 }, { totalUnits: 0 }])).toBe(1.005);
    expect(formatEssayExamScore(201)).toBe('1.01');
    expect(formatEssayExamScore(0)).toBe('0.00');
    expect(formatEssayExamScore(2000)).toBe('10.00');
  });
});
