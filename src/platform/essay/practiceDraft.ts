import type { EssayGrade } from '../../domain/essay/types';

export type EssayReadingMode = 'full' | 'summary';
export type EssayBlockPhase = 'reading' | 'writing' | 'feedback';

export interface EssayBlockDraft {
  phase: EssayBlockPhase;
  answerHtml: string;
  answerText: string;
  revision: number;
  peekCount: number;
  grade?: EssayGrade;
  gradedRevision?: number;
}

export interface EssayPracticeDraft {
  readingMode: EssayReadingMode;
  blocks: Record<string, EssayBlockDraft>;
}

const PRACTICE_DRAFT_PREFIX = 'studyhub_essay_practice_v2:';

export function createInitialBlockDraft(): EssayBlockDraft {
  return {
    phase: 'reading',
    answerHtml: '',
    answerText: '',
    revision: 0,
    peekCount: 0,
  };
}

export function createInitialPracticeDraft(
  blockIds: readonly string[] = [],
): EssayPracticeDraft {
  const blocks: Record<string, EssayBlockDraft> = {};
  for (const id of blockIds) {
    blocks[id] = createInitialBlockDraft();
  }
  return {
    readingMode: 'full',
    blocks,
  };
}

function isValidReadingMode(value: unknown): value is EssayReadingMode {
  return value === 'full' || value === 'summary';
}

function isValidPhase(value: unknown): value is EssayBlockPhase {
  return value === 'reading' || value === 'writing' || value === 'feedback';
}

function sanitizeBlockDraft(raw: unknown): EssayBlockDraft {
  if (!raw || typeof raw !== 'object') {
    return createInitialBlockDraft();
  }
  const obj = raw as Partial<EssayBlockDraft>;
  return {
    phase: isValidPhase(obj.phase) ? obj.phase : 'reading',
    answerHtml: typeof obj.answerHtml === 'string' ? obj.answerHtml : '',
    answerText: typeof obj.answerText === 'string' ? obj.answerText : '',
    revision:
      typeof obj.revision === 'number' && Number.isInteger(obj.revision) && obj.revision >= 0
        ? obj.revision
        : 0,
    peekCount:
      typeof obj.peekCount === 'number' && Number.isInteger(obj.peekCount) && obj.peekCount >= 0
        ? obj.peekCount
        : 0,
    grade: obj.grade && typeof obj.grade === 'object' ? obj.grade : undefined,
    gradedRevision:
      typeof obj.gradedRevision === 'number' && Number.isInteger(obj.gradedRevision)
        ? obj.gradedRevision
        : undefined,
  };
}

export function readPracticeDraft(
  questionId: string,
  blockIds: readonly string[] = [],
): EssayPracticeDraft {
  if (typeof window === 'undefined') {
    return createInitialPracticeDraft(blockIds);
  }
  try {
    const raw = window.localStorage.getItem(`${PRACTICE_DRAFT_PREFIX}${questionId}`);
    if (!raw) return createInitialPracticeDraft(blockIds);
    const parsed = JSON.parse(raw) as Partial<EssayPracticeDraft>;
    if (!parsed || typeof parsed !== 'object') {
      return createInitialPracticeDraft(blockIds);
    }

    const blocks: Record<string, EssayBlockDraft> = {};
    const parsedBlocks =
      parsed.blocks && typeof parsed.blocks === 'object'
        ? (parsed.blocks as Record<string, unknown>)
        : {};

    const keys = blockIds.length > 0 ? blockIds : Object.keys(parsedBlocks);
    for (const id of keys) {
      blocks[id] = sanitizeBlockDraft(parsedBlocks[id]);
    }
    for (const id of Object.keys(parsedBlocks)) {
      if (!(id in blocks)) {
        blocks[id] = sanitizeBlockDraft(parsedBlocks[id]);
      }
    }

    return {
      readingMode: isValidReadingMode(parsed.readingMode) ? parsed.readingMode : 'full',
      blocks,
    };
  } catch {
    return createInitialPracticeDraft(blockIds);
  }
}

export function writePracticeDraft(
  questionId: string,
  draft: EssayPracticeDraft,
): void {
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
