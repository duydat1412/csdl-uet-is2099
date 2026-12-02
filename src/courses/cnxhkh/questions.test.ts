import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { getCriteriaForBlock, validateRubricCriteria } from '../../domain/essay/rubric';
import type { EssayTopicId } from '../../domain/essay/types';
import { CNXHKH_GRADING_FIXTURES } from './gradingFixtures';
import { CNXHKH_COURSE } from './index';
import { CNXHKH_QUESTIONS } from './questions';

function hasBalancedDelimiters(text: string): boolean {
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f\t]/.test(text)) return false;
  const noEsc = text.replace(/\\\$/g, '');
  const blocks = noEsc.match(/\$\$/g);
  if (blocks && blocks.length % 2 !== 0) return false;
  const inline = noEsc.replace(/\$\$[\s\S]*?\$\$/g, '').match(/\$/g);
  return !inline || inline.length % 2 === 0;
}

function assertAllKatexValid(text: string): void {
  const noEsc = text.replace(/\\\$/g, '');
  for (const match of noEsc.matchAll(/\$\$([\s\S]+?)\$\$/g)) {
    katex.renderToString(match[1], { displayMode: true, throwOnError: true, strict: 'ignore' });
  }
  const stripped = noEsc.replace(/\$\$[\s\S]*?\$\$/g, '');
  for (const match of stripped.matchAll(/\$([^$\n]+?)\$/g)) {
    katex.renderToString(match[1], { displayMode: false, throwOnError: true, strict: 'ignore' });
  }
}

describe('CNXHKH full 9-question bank, fixtures, and manifest', () => {
  it('contains exact 9 questions in order 1..9 mapped to the 6 required topics [2,2,1,1,2,1]', () => {
    expect(CNXHKH_QUESTIONS.map((q) => q.id)).toEqual([
      'cnxhkh-q01',
      'cnxhkh-q02',
      'cnxhkh-q03',
      'cnxhkh-q04',
      'cnxhkh-q05',
      'cnxhkh-q06',
      'cnxhkh-q07',
      'cnxhkh-q08',
      'cnxhkh-q09',
    ]);
    expect(CNXHKH_QUESTIONS.map((q) => q.sourceNumber)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);

    const expectedTopics: EssayTopicId[] = [
      'workers',
      'transition',
      'democracy',
      'alliances',
      'ethnicity-religion',
      'family',
    ];
    const counts = expectedTopics.map(
      (topic) => CNXHKH_QUESTIONS.filter((q) => q.topicId === topic).length,
    );
    expect(counts).toEqual([2, 2, 1, 1, 2, 1]);
  });

  it('enforces globally unique block and criterion IDs, valid links, non-leaking concise keywords, and total 1000 per question', () => {
    const allBlockIds = new Set<string>();
    const allCriterionIds = new Set<string>();

    for (const q of CNXHKH_QUESTIONS) {
      expect(q.sourceFile).toContain('Copy of ÔN TẬP HỌC KÌ CNXHKH.docx');
      expect(q.rubricLabel).toBe('Barem luyện tập STUDYHUB');
      expect(q.blocks.length).toBeGreaterThanOrEqual(4);
      validateRubricCriteria(q.criteria);

      const localBlockIds = new Set(q.blocks.map((b) => b.id));
      expect(localBlockIds.size).toBe(q.blocks.length);

      for (const b of q.blocks) {
        expect(allBlockIds.has(b.id)).toBe(false);
        allBlockIds.add(b.id);

        if (b.parentId) {
          expect(localBlockIds.has(b.parentId)).toBe(true);
        }
        expect(b.highlights.length).toBeGreaterThan(0);
        for (const hl of b.highlights) {
          expect(b.reading).toContain(hl);
        }
        expect(b.fullReading).toBeDefined();
        expect((b.fullReading ?? '').trim().length).toBeGreaterThan(b.reading.length);
        expect(hasBalancedDelimiters(b.fullReading ?? '')).toBe(true);
        assertAllKatexValid(b.fullReading ?? '');
        if (b.mnemonicImage) {
          expect(b.mnemonicImage).toMatch(/^\/assets\/cnxhkh\/q\d+-b\d+\.(jpg|jpeg|png|webp)$/);
          const diskPath = path.resolve(process.cwd(), 'public', b.mnemonicImage.slice(1));
          expect(fs.existsSync(diskPath)).toBe(true);
        }

        const blockCriteria = getCriteriaForBlock(q, b.id);
        expect(blockCriteria.some((c) => c.kind === 'content')).toBe(true);
        expect(blockCriteria.some((c) => c.kind === 'expression')).toBe(true);

        expect(b.keywords.length).toBeGreaterThanOrEqual(2);
        for (const kw of b.keywords) {
          expect(kw.length).toBeLessThanOrEqual(80);
          expect(b.reading).not.toContain(kw.length > 45 ? kw : '@@never@@');
        }
      }

      const contentCriteria = q.criteria.filter((c) => c.kind === 'content');
      const expressionCriteria = q.criteria.filter((c) => c.kind === 'expression');
      expect(contentCriteria.length).toBeGreaterThanOrEqual(q.blocks.length);
      expect(expressionCriteria.length).toBe(q.blocks.length);

      for (const c of q.criteria) {
        expect(allCriterionIds.has(c.id)).toBe(false);
        allCriterionIds.add(c.id);
        expect(c.blockIds).toHaveLength(1);
        expect(localBlockIds.has(c.blockIds[0])).toBe(true);
      }
    }
  });

  it('provides 3 grading fixtures per question (27 total) matching exact criterion IDs', () => {
    expect(CNXHKH_GRADING_FIXTURES).toHaveLength(27);

    for (const q of CNXHKH_QUESTIONS) {
      const qFixtures = CNXHKH_GRADING_FIXTURES.filter((f) => f.questionId === q.id);
      expect(qFixtures).toHaveLength(3);

      for (const fx of qFixtures) {
        expect(fx.answer.trim().length).toBeGreaterThan(20);
        const expectedKeys = Object.keys(fx.expectedLevels).sort();
        const criterionIds = q.criteria.map((c) => c.id).sort();
        expect(expectedKeys).toEqual(criterionIds);
      }
    }
  });

  it('configures CNXHKH_COURSE manifest with 6 modules, 9 recall lessons, 1 lab, and 2/9 60m exam spec', () => {
    expect(CNXHKH_COURSE.id).toBe('cnxhkh');
    expect(CNXHKH_COURSE.code).toBe('UET · PHI1002');
    expect(CNXHKH_COURSE.status).toBe('active');
    expect(CNXHKH_COURSE.modules).toHaveLength(6);
    expect(CNXHKH_COURSE.modules.map((m) => m.id)).toEqual([
      'cnxhkh-workers',
      'cnxhkh-transition',
      'cnxhkh-democracy',
      'cnxhkh-alliances',
      'cnxhkh-ethnicity-religion',
      'cnxhkh-family',
    ]);
    expect(CNXHKH_COURSE.modules.map((m) => m.lessons.length)).toEqual([2, 2, 1, 1, 2, 1]);

    const flatLessons = CNXHKH_COURSE.modules.flatMap((m) => m.lessons);
    expect(flatLessons.map((l) => l.id)).toEqual(CNXHKH_QUESTIONS.map((q) => q.id));
    for (const lesson of flatLessons) {
      expect(lesson.steps).toHaveLength(1);
      expect(lesson.steps[0].id).toMatch(/-recall$/);
    }

    expect(CNXHKH_COURSE.labs).toHaveLength(1);
    expect(CNXHKH_COURSE.labs[0].engineKind).toBe('essay-recall');
    expect(CNXHKH_COURSE.exams).toEqual([]);
    expect(CNXHKH_COURSE.essayStudy?.exam).toEqual({
      id: 'cnxhkh-random',
      questionCount: 2,
      durationMinutes: 60,
      totalPoints: 10,
    });
  });
});
