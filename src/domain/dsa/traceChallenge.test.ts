import { describe, expect, it } from 'vitest';
import { SequenceTraceChallenge } from '../types';
import { gradeTrace } from './traceChallenge';

const makeSeqChallenge = (
  expected: string,
  commonMistakeHints?: SequenceTraceChallenge['commonMistakeHints'],
): SequenceTraceChallenge => ({
  type: 'dsa-trace',
  prompt: 'Nhập chuỗi trạng thái',
  hints: ['Gợi ý'],
  solutionSummary: expected,
  commonMistakeHints,
  grading: { kind: 'sequence', expected },
});

const diamondChallenge: SequenceTraceChallenge = {
  type: 'dsa-trace',
  prompt: 'Tìm đường đi ngắn nhất từ A tới D',
  hints: ['Dùng BFS'],
  solutionSummary: 'A -> B -> D',
  grading: {
    kind: 'shortest-path',
    source: 'A',
    target: 'D',
    edges: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['C', 'D'],
      ['B', 'C'],
    ],
    directed: false,
    minimumHops: 2,
  },
};

describe('traceChallenge grader', () => {
  it('normalizes tokens but preserves state boundaries', () => {
    expect(gradeTrace(makeSeqChallenge('- 10 8\n- 10 9'), '-,10,8\r\n- 10 9').correct).toBe(true);
    expect(gradeTrace(makeSeqChallenge('- 10 8\n- 10 9'), '- 10 8 - 10 9').correct).toBe(false);
    expect(gradeTrace(makeSeqChallenge('C B A'), 'c, b, a').correct).toBe(true);
    const trap = gradeTrace(
      makeSeqChallenge('- 10 8', [{ wrongAnswer: '10 8', coachMessage: 'Thiếu sentinel - ở ô 0!' }]),
      '10, 8',
    );
    expect(trap.correct).toBe(false);
    expect(trap.coachMessage).toContain('sentinel');
  });

  it('accepts alternate shortest paths and rejects invalid routes', () => {
    expect(
      ['a -> b -> d', 'A C D', 'A D', 'A B C D', 'A B C'].map(
        (answer) => gradeTrace(diamondChallenge, answer).correct,
      ),
    ).toEqual([true, true, false, false, false]);
  });
});
