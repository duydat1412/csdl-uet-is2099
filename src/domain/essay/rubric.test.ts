import { describe, expect, it } from 'vitest';
import { getCriteriaForBlock, scoreBlockRubric, scoreRubric, validateRubricCriteria } from './rubric';
import type { CriterionAssessment, EssayQuestion, RubricCriterion, RubricLevel } from './types';

const PILOT_CRITERIA: RubricCriterion[] = [
  {
    id: 'q5-part-a',
    kind: 'content',
    description: 'Bản chất chính trị, kinh tế và tư tưởng - văn hóa - xã hội của nền dân chủ XHCN',
    blockIds: ['q5-b1', 'q5-b2', 'q5-b3'],
    partialUnits: 225,
    metUnits: 450,
  },
  {
    id: 'q5-part-b',
    kind: 'content',
    description: 'Sáu đặc điểm của Nhà nước pháp quyền XHCN ở Việt Nam',
    blockIds: ['q5-b4', 'q5-b5'],
    partialUnits: 225,
    metUnits: 450,
  },
  {
    id: 'q5-expression',
    kind: 'expression',
    description: 'Cấu trúc mạch lạc, lập luận rõ quan hệ giữa dân chủ XHCN và Nhà nước pháp quyền',
    blockIds: [],
    partialUnits: 50,
    metUnits: 100,
  },
];

function makeAssessments(levels: [RubricLevel, RubricLevel, RubricLevel]): CriterionAssessment[] {
  return [
    { criterionId: 'q5-part-a', level: levels[0], feedback: 'ok', evidence: null },
    { criterionId: 'q5-part-b', level: levels[1], feedback: 'ok', evidence: null },
    { criterionId: 'q5-expression', level: levels[2], feedback: 'ok', evidence: null },
  ];
}

describe('scoreRubric', () => {
  it('computes 675 when group 1 is met (450), group 2 is partial (225), and expression is missing (0)', () => {
    const score = scoreRubric(PILOT_CRITERIA, makeAssessments(['met', 'partial', 'missing']));
    expect(score).toBe(675);
  });

  it('computes 100 when both content groups are missing and only expression is met', () => {
    const score = scoreRubric(PILOT_CRITERIA, makeAssessments(['missing', 'missing', 'met']));
    expect(score).toBe(100);
  });

  it('computes 1000 when all criteria are met and 0 when all are missing', () => {
    expect(scoreRubric(PILOT_CRITERIA, makeAssessments(['met', 'met', 'met']))).toBe(1000);
    expect(scoreRubric(PILOT_CRITERIA, makeAssessments(['missing', 'missing', 'missing']))).toBe(0);
  });

  it('rejects missing, duplicate, or unknown criterion IDs and invalid enum levels', () => {
    expect(() =>
      scoreRubric(PILOT_CRITERIA, makeAssessments(['met', 'met', 'met']).slice(0, 2)),
    ).toThrow(/missing/i);

    const dup = makeAssessments(['met', 'met', 'met']);
    dup.push({ criterionId: 'q5-part-a', level: 'met', feedback: 'dup', evidence: null });
    expect(() => scoreRubric(PILOT_CRITERIA, dup)).toThrow(/duplicate/i);

    const unknown = [
      ...makeAssessments(['met', 'met', 'met']).slice(0, 2),
      { criterionId: 'unknown-id', level: 'met' as const, feedback: 'x', evidence: null },
    ];
    expect(() => scoreRubric(PILOT_CRITERIA, unknown)).toThrow(/unknown|missing/i);

    const badEnum = [
      ...makeAssessments(['met', 'met', 'met']).slice(0, 2),
      {
        criterionId: 'q5-expression',
        level: 'full' as unknown as RubricLevel,
        feedback: 'x',
        evidence: null,
      },
    ];
    expect(() => scoreRubric(PILOT_CRITERIA, badEnum)).toThrow(/level/i);
  });

  it('rejects criteria whose partial/met units are invalid or whose total max does not equal 1000', () => {
    const wrongTotal: RubricCriterion[] = [
      { ...PILOT_CRITERIA[0], metUnits: 400 },
      PILOT_CRITERIA[1],
      PILOT_CRITERIA[2],
    ];
    expect(() => validateRubricCriteria(wrongTotal)).toThrow(/1000/);

    const badPartialZero: RubricCriterion[] = [
      { ...PILOT_CRITERIA[0], partialUnits: 0 },
      PILOT_CRITERIA[1],
      PILOT_CRITERIA[2],
    ];
    expect(() => validateRubricCriteria(badPartialZero)).toThrow(/partialUnits/i);

    const badPartialGteMet: RubricCriterion[] = [
      { ...PILOT_CRITERIA[0], partialUnits: 450 },
      PILOT_CRITERIA[1],
      PILOT_CRITERIA[2],
    ];
    expect(() => validateRubricCriteria(badPartialGteMet)).toThrow(/partialUnits/i);

    const duplicateCriterion: RubricCriterion[] = [
      PILOT_CRITERIA[0],
      { ...PILOT_CRITERIA[1], id: 'q5-part-a' },
      PILOT_CRITERIA[2],
    ];
    expect(() => validateRubricCriteria(duplicateCriterion)).toThrow(/duplicate/i);
  });

  it('scores a single block cleanly via scoreBlockRubric using only criteria mapped to that blockId', () => {
    const fakeQuestion = {
      id: 'q-block-test',
      criteria: [
        { id: 'c-b1-a', kind: 'content', description: 'Ý 1', blockIds: ['b1'], partialUnits: 100, metUnits: 200 },
        { id: 'c-b1-e', kind: 'expression', description: 'Diễn đạt b1', blockIds: ['b1'], partialUnits: 25, metUnits: 50 },
        { id: 'c-b2-a', kind: 'content', description: 'Ý 2', blockIds: ['b2'], partialUnits: 375, metUnits: 750 },
      ],
    } as unknown as EssayQuestion;

    const b1Criteria = getCriteriaForBlock(fakeQuestion, 'b1');
    expect(b1Criteria.map((c) => c.id)).toEqual(['c-b1-a', 'c-b1-e']);

    const result = scoreBlockRubric(fakeQuestion.criteria, 'b1', [
      { criterionId: 'c-b1-a', level: 'met', feedback: 'Tốt', evidence: null },
      { criterionId: 'c-b1-e', level: 'partial', feedback: 'Tạm', evidence: null },
    ]);
    expect(result).toEqual({ totalUnits: 225, maxUnits: 250 });

    // Rejects criterion from another block
    expect(() =>
      scoreBlockRubric(fakeQuestion.criteria, 'b1', [
        { criterionId: 'c-b1-a', level: 'met', feedback: 'Tốt', evidence: null },
        { criterionId: 'c-b2-a', level: 'met', feedback: 'Sai khối', evidence: null },
      ]),
    ).toThrow(/unknown/i);
  });
});
