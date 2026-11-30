import type { EssayExamAttempt } from '../../domain/essay/types';

const EXAM_ATTEMPT_STORAGE_PREFIX = 'studyhub_essay_exam_attempt_v1:';

export function readEssayAttempt(courseId: string): EssayExamAttempt | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${EXAM_ATTEMPT_STORAGE_PREFIX}${courseId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<EssayExamAttempt>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      typeof parsed.id !== 'string' ||
      !Array.isArray(parsed.questionIds) ||
      parsed.questionIds.length !== 2 ||
      typeof parsed.startedAtMs !== 'number' ||
      typeof parsed.deadlineAtMs !== 'number'
    ) {
      return null;
    }
    return {
      id: parsed.id,
      mode: parsed.mode === 'guided' ? 'guided' : 'exam',
      questionIds: [String(parsed.questionIds[0]), String(parsed.questionIds[1])],
      startedAtMs: parsed.startedAtMs,
      deadlineAtMs: parsed.deadlineAtMs,
      drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
      phase:
        parsed.phase === 'closed' || parsed.phase === 'saved' ? parsed.phase : 'writing',
      closedAtMs: typeof parsed.closedAtMs === 'number' ? parsed.closedAtMs : undefined,
      grades: parsed.grades && typeof parsed.grades === 'object' ? parsed.grades : {},
    };
  } catch {
    return null;
  }
}

export function writeEssayAttempt(courseId: string, attempt: EssayExamAttempt): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      `${EXAM_ATTEMPT_STORAGE_PREFIX}${courseId}`,
      JSON.stringify(attempt),
    );
  } catch {
    // Ignore storage quota errors safely
  }
}

export function clearEssayAttempt(courseId: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${EXAM_ATTEMPT_STORAGE_PREFIX}${courseId}`);
  } catch {
    // Ignore storage removal errors safely
  }
}
