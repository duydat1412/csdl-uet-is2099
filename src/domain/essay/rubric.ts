import type {
  CriterionAssessment,
  EssayGrade,
  EssayQuestion,
  RubricCriterion,
  RubricLevel,
} from './types';

export const ESSAY_RUBRIC_TOTAL_UNITS = 1000;

export function isValidRubricLevel(value: unknown): value is RubricLevel {
  return value === 'missing' || value === 'partial' || value === 'met';
}

export function normalizeUnicodeText(input: string): string {
  return input.normalize('NFC').replace(/\s+/g, ' ').trim();
}

export function validateRubricCriteria(criteria: readonly RubricCriterion[]): void {
  if (!Array.isArray(criteria) || criteria.length === 0) {
    throw new Error('Rubric must contain at least one criterion.');
  }

  const seenIds = new Set<string>();
  let totalMax = 0;

  for (const criterion of criteria) {
    if (!criterion.id || typeof criterion.id !== 'string') {
      throw new Error('Rubric criterion id must be a non-empty string.');
    }
    if (seenIds.has(criterion.id)) {
      throw new Error(`Duplicate rubric criterion id: ${criterion.id}`);
    }
    seenIds.add(criterion.id);

    if (
      !Number.isInteger(criterion.partialUnits) ||
      !Number.isInteger(criterion.metUnits) ||
      criterion.partialUnits <= 0 ||
      criterion.partialUnits >= criterion.metUnits
    ) {
      throw new Error(
        `Invalid partialUnits/metUnits on criterion ${criterion.id}: expected 0 < partialUnits < metUnits.`,
      );
    }

    totalMax += criterion.metUnits;
  }

  if (totalMax !== ESSAY_RUBRIC_TOTAL_UNITS) {
    throw new Error(
      `Total metUnits must equal ${ESSAY_RUBRIC_TOTAL_UNITS}, received ${totalMax}.`,
    );
  }
}

export function scoreRubric(
  criteria: readonly RubricCriterion[],
  assessments: readonly CriterionAssessment[],
): number {
  validateRubricCriteria(criteria);

  const byCriterion = new Map<string, RubricCriterion>();
  for (const c of criteria) {
    byCriterion.set(c.id, c);
  }

  const seenAssessmentIds = new Set<string>();
  let total = 0;

  for (const assessment of assessments) {
    if (!byCriterion.has(assessment.criterionId)) {
      throw new Error(`Unknown rubric criterion id in assessment: ${assessment.criterionId}`);
    }
    if (seenAssessmentIds.has(assessment.criterionId)) {
      throw new Error(`Duplicate assessment for criterion id: ${assessment.criterionId}`);
    }
    if (!isValidRubricLevel(assessment.level)) {
      throw new Error(
        `Invalid rubric level for ${assessment.criterionId}: ${String(assessment.level)}`,
      );
    }
    seenAssessmentIds.add(assessment.criterionId);

    const criterion = byCriterion.get(assessment.criterionId)!;
    if (assessment.level === 'met') {
      total += criterion.metUnits;
    } else if (assessment.level === 'partial') {
      total += criterion.partialUnits;
    }
  }

  if (seenAssessmentIds.size !== criteria.length) {
    const missing = criteria
      .map((c) => c.id)
      .filter((id) => !seenAssessmentIds.has(id));
    throw new Error(`Missing rubric assessments for criterion IDs: ${missing.join(', ')}`);
  }

  return total;
}

export function getCriteriaForBlock(
  question: EssayQuestion,
  blockId: string,
): RubricCriterion[] {
  return question.criteria.filter((c) => c.blockIds.includes(blockId));
}

export function scoreBlockRubric(
  criteria: readonly RubricCriterion[],
  blockId: string,
  assessments: readonly CriterionAssessment[],
): { totalUnits: number; maxUnits: number } {
  validateRubricCriteria(criteria);
  const targetCriteria = criteria.filter((c) => c.blockIds.includes(blockId));
  if (targetCriteria.length === 0) {
    throw new Error(`No rubric criteria mapped to blockId: ${blockId}`);
  }

  const byCriterion = new Map<string, RubricCriterion>();
  let maxUnits = 0;
  for (const c of targetCriteria) {
    byCriterion.set(c.id, c);
    maxUnits += c.metUnits;
  }

  const seenAssessmentIds = new Set<string>();
  let totalUnits = 0;

  for (const assessment of assessments) {
    if (!byCriterion.has(assessment.criterionId)) {
      throw new Error(
        `Unknown rubric criterion id for block ${blockId}: ${assessment.criterionId}`,
      );
    }
    if (seenAssessmentIds.has(assessment.criterionId)) {
      throw new Error(`Duplicate assessment for criterion id: ${assessment.criterionId}`);
    }
    if (!isValidRubricLevel(assessment.level)) {
      throw new Error(
        `Invalid rubric level for ${assessment.criterionId}: ${String(assessment.level)}`,
      );
    }
    seenAssessmentIds.add(assessment.criterionId);

    const criterion = byCriterion.get(assessment.criterionId)!;
    if (assessment.level === 'met') {
      totalUnits += criterion.metUnits;
    } else if (assessment.level === 'partial') {
      totalUnits += criterion.partialUnits;
    }
  }

  if (seenAssessmentIds.size !== targetCriteria.length) {
    const missing = targetCriteria
      .map((c) => c.id)
      .filter((id) => !seenAssessmentIds.has(id));
    throw new Error(
      `Missing rubric assessments for block ${blockId}: ${missing.join(', ')}`,
    );
  }

  return { totalUnits, maxUnits };
}

export function buildBlankGrade(question: EssayQuestion): EssayGrade {
  const criteria: CriterionAssessment[] = question.criteria.map((c) => ({
    criterionId: c.id,
    level: 'missing',
    feedback: 'Bài viết còn trống nên chưa ghi nhận ý đạt.',
    evidence: null,
  }));

  return {
    questionId: question.id,
    rubricVersion: question.rubricVersion,
    source: 'blank',
    criteria,
    totalUnits: 0,
    maxUnits: ESSAY_RUBRIC_TOTAL_UNITS,
  };
}

export function buildBlankBlockGrade(question: EssayQuestion, blockId: string): EssayGrade {
  const targetCriteria = getCriteriaForBlock(question, blockId);
  const maxUnits = targetCriteria.reduce((acc, c) => acc + c.metUnits, 0);
  return {
    questionId: question.id,
    blockId,
    rubricVersion: question.rubricVersion,
    source: 'blank',
    criteria: targetCriteria.map((c) => ({
      criterionId: c.id,
      level: 'missing',
      feedback: 'Phần này còn trống nên chưa ghi nhận ý đạt.',
      evidence: null,
    })),
    totalUnits: 0,
    maxUnits,
  };
}
