import type { EssayGrade } from '../../domain/essay/types';

export type EssayPracticePhase = 'reading' | 'writing' | 'feedback';

export interface EssayPracticeDraft {
  phase: EssayPracticePhase;
  answer: string;
  revision: number;
  peekCount: number;
  grade?: EssayGrade;
  gradedRevision?: number;
}

const PRACTICE_DRAFT_PREFIX = 'studyhub_essay_practice_v1:';

export function createInitialPracticeDraft(): EssayPracticeDraft {
  return {
    phase: 'reading',
    answer: '',
    revision: 0,
    peekCount: 0,
  };
}

function isValidPhase(value: unknown): value is EssayPracticePhase {
  return value === 'reading' || value === 'writing' || value === 'feedback';
}

export function readPracticeDraft(questionId: string): EssayPracticeDraft {
  if (typeof window === 'undefined') {
    return createInitialPracticeDraft();
  }
  try {
    const raw = window.localStorage.getItem(`${PRACTICE_DRAFT_PREFIX}${questionId}`);
    if (!raw) return createInitialPracticeDraft();
    const parsed = JSON.parse(raw) as Partial<EssayPracticeDraft>;
    if (!parsed || typeof parsed !== 'object') {
      return createInitialPracticeDraft();
    }
    return {
      phase: isValidPhase(parsed.phase) ? parsed.phase : 'reading',
      answer: typeof parsed.answer === 'string' ? parsed.answer : '',
      revision:
        typeof parsed.revision === 'number' && Number.isInteger(parsed.revision) && parsed.revision >= 0
          ? parsed.revision
          : 0,
      peekCount:
        typeof parsed.peekCount === 'number' && Number.isInteger(parsed.peekCount) && parsed.peekCount >= 0
          ? parsed.peekCount
          : 0,
      grade: parsed.grade && typeof parsed.grade === 'object' ? parsed.grade : undefined,
      gradedRevision:
        typeof parsed.gradedRevision === 'number' && Number.isInteger(parsed.gradedRevision)
          ? parsed.gradedRevision
          : undefined,
    };
  } catch {
    return createInitialPracticeDraft();
  }
}

export function writePracticeDraft(questionId: string, draft: EssayPracticeDraft): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      `${PRACTICE_DRAFT_PREFIX}${questionId}`,
      JSON.stringify(draft),
    );
  } catch {
    // Ignore storage quota errors safely
  }
}
