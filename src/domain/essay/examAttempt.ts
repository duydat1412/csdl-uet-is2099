import type {
  EssayExamAttempt,
  EssayExamMode,
  EssayGrade,
} from './types';

export const EXAM_DURATION_MS = 60 * 60 * 1000;

function clampUnitRng(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  if (value >= 1) return 1 - Number.EPSILON;
  return value;
}

export function drawTwoDistinctQuestionIds(
  questionIds: readonly string[],
  rng: () => number = Math.random,
): [string, string] {
  if (questionIds.length < 2) {
    throw new Error('Question bank must contain at least 2 questions.');
  }
  const unique = new Set(questionIds);
  if (unique.size !== questionIds.length) {
    throw new Error('Question bank contains duplicate question IDs.');
  }

  const copy = [...questionIds];
  const n = copy.length;

  const firstIdx = Math.floor(clampUnitRng(rng()) * n);
  [copy[0], copy[firstIdx]] = [copy[firstIdx], copy[0]];

  const secondIdx = 1 + Math.floor(clampUnitRng(rng()) * (n - 1));
  [copy[1], copy[secondIdx]] = [copy[secondIdx], copy[1]];

  return [copy[0], copy[1]];
}

export function generateEssayAttemptId(nowMs: number): string {
  const randomSuffix = Math.random().toString(36).slice(2, 8);
  return `essay-${nowMs}-${randomSuffix}`;
}

export function startEssayAttempt(
  questionIds: readonly string[],
  mode: EssayExamMode,
  nowMs: number,
  rng: () => number = Math.random,
  attemptId?: string,
): EssayExamAttempt {
  const picked = drawTwoDistinctQuestionIds(questionIds, rng);
  return {
    id: attemptId ?? generateEssayAttemptId(nowMs),
    mode,
    questionIds: picked,
    startedAtMs: nowMs,
    deadlineAtMs: nowMs + EXAM_DURATION_MS,
    drafts: {
      [picked[0]]: '',
      [picked[1]]: '',
    },
    phase: 'writing',
    grades: {},
  };
}

export function closeEssayAttempt(
  attempt: EssayExamAttempt,
  nowMs: number,
): EssayExamAttempt {
  if (attempt.phase !== 'writing') {
    return attempt;
  }
  const effectiveClosedAt = Math.min(nowMs, attempt.deadlineAtMs);
  return {
    ...attempt,
    phase: 'closed',
    closedAtMs: effectiveClosedAt,
  };
}

export function applyEssayEdit(
  attempt: EssayExamAttempt,
  questionId: string,
  value: string,
  nowMs: number,
): EssayExamAttempt {
  if (attempt.phase !== 'writing') {
    return attempt;
  }
  if (nowMs >= attempt.deadlineAtMs) {
    return closeEssayAttempt(attempt, attempt.deadlineAtMs);
  }
  if (!attempt.questionIds.includes(questionId)) {
    return attempt;
  }
  return {
    ...attempt,
    drafts: {
      ...attempt.drafts,
      [questionId]: value,
    },
  };
}

export function hydrateEssayAttempt(
  attempt: EssayExamAttempt,
  nowMs: number,
): { attempt: EssayExamAttempt; remainingMs: number } {
  if (attempt.phase === 'writing' && nowMs >= attempt.deadlineAtMs) {
    return {
      attempt: closeEssayAttempt(attempt, attempt.deadlineAtMs),
      remainingMs: 0,
    };
  }
  if (attempt.phase !== 'writing') {
    return {
      attempt,
      remainingMs: 0,
    };
  }
  return {
    attempt,
    remainingMs: Math.max(0, attempt.deadlineAtMs - nowMs),
  };
}

export function computeEssayExamTotalUnits(
  grades:
    | ReadonlyArray<{ totalUnits: number } | undefined>
    | Record<string, EssayGrade | undefined>,
): number {
  const values = Array.isArray(grades) ? grades : Object.values(grades);
  let sum = 0;
  for (const g of values) {
    if (g && typeof g.totalUnits === 'number' && Number.isFinite(g.totalUnits)) {
      sum += g.totalUnits;
    }
  }
  return sum;
}

export function computeEssayExamScore(
  grades:
    | ReadonlyArray<{ totalUnits: number } | undefined>
    | Record<string, EssayGrade | undefined>,
): number {
  return computeEssayExamTotalUnits(grades) / 200;
}

/**
 * Formats an integer unit sum (0..2000 for two 1000-unit questions) as /10.00 score,
 * rounding half-up strictly in integer arithmetic to avoid binary float 1.005 truncation.
 */
export function formatEssayExamScore(totalUnits: number): string {
  const clamped = Math.max(0, Math.round(totalUnits));
  const centiPoints = Math.floor((clamped + 1) / 2);
  const whole = Math.floor(centiPoints / 100);
  const frac = centiPoints % 100;
  return `${whole}.${String(frac).padStart(2, '0')}`;
}
