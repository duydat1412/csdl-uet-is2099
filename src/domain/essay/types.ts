export type EssayTopicId =
  | 'workers'
  | 'transition'
  | 'democracy'
  | 'alliances'
  | 'ethnicity-religion'
  | 'family';

export type EssayBlockRole = 'concept' | 'characteristics' | 'conditions' | 'application';

export interface EssayBlock {
  id: string;
  parentId?: string;
  role: EssayBlockRole;
  label: string;
  reading: string;
  fullReading?: string;
  highlights: string[];
  mnemonic: string;
  mnemonicImage?: string;
  keywords: string[];
}

export type RubricCriterionKind = 'content' | 'expression';

export interface RubricCriterion {
  id: string;
  kind: RubricCriterionKind;
  description: string;
  blockIds: string[];
  partialUnits: number;
  metUnits: number;
}

export type RubricLevel = 'missing' | 'partial' | 'met';

export interface CriterionAssessment {
  criterionId: string;
  level: RubricLevel;
  feedback: string;
  evidence: string | null;
}

export type EssayGradeSource = 'groq' | 'self' | 'blank';

export interface EssayGrade {
  questionId: string;
  blockId?: string;
  rubricVersion: string;
  source: EssayGradeSource;
  criteria: CriterionAssessment[];
  totalUnits: number;
  maxUnits?: number;
}

export interface EssayQuestion {
  id: string;
  topicId: EssayTopicId;
  sourceNumber: number;
  sourceFile: string;
  sourceNote: string;
  rubricLabel: string;
  prompt: string;
  blocks: EssayBlock[];
  rubricVersion: string;
  criteria: RubricCriterion[];
}

export interface EssayExamSpec {
  id: string;
  questionCount: number;
  durationMinutes: number;
  totalPoints: number;
}

export interface EssayStudySpec {
  questions: readonly EssayQuestion[];
  exam: EssayExamSpec;
}

export interface GradeEssayRequest {
  questionId: string;
  blockId?: string;
  rubricVersion: string;
  answer: string;
}

export type GradeEssayErrorCode =
  | 'method_not_allowed'
  | 'invalid_request'
  | 'stale_rubric'
  | 'too_large'
  | 'rate_limited'
  | 'unavailable'
  | 'timeout'
  | 'provider_error'
  | 'network';

export type GradeEssayResponse =
  | { ok: true; grade: EssayGrade }
  | { ok: false; code: GradeEssayErrorCode; message?: string };

export type EssayExamMode = 'exam' | 'guided';

export interface EssayExamAttempt {
  id: string;
  mode: EssayExamMode;
  questionIds: [string, string];
  startedAtMs: number;
  deadlineAtMs: number;
  drafts: Record<string, string>;
  phase: 'writing' | 'closed' | 'saved';
  closedAtMs?: number;
  grades: Record<string, EssayGrade | undefined>;
}
