import { SequenceTraceChallenge } from '../types';

function normalizeLine(line: string): string {
  return line
    .trim()
    .replace(/,/g, ' ')
    .replace(/\s+/g, ' ')
    .toUpperCase();
}

function normalizeSequenceText(input: string): string[] {
  return input
    .split(/\r?\n/)
    .map(normalizeLine)
    .filter((line) => line.length > 0);
}

function parsePathTokens(input: string): string[] {
  return input
    .trim()
    .replace(/->|→/g, ' ')
    .replace(/,/g, ' ')
    .split(/\s+/)
    .map((tok) => tok.trim().toUpperCase())
    .filter((tok) => tok.length > 0);
}

/**
 * Grades written algorithm traces (state sequences and shortest-path routes) with trap coaching.
 */
export function gradeTrace(
  challenge: SequenceTraceChallenge,
  answer: string,
): { correct: boolean; coachMessage?: string } {
  const trimmed = answer.trim();
  if (!trimmed) {
    return {
      correct: false,
      coachMessage: 'Hãy nhập dãy trạng thái trước khi kiểm tra đáp án.',
    };
  }

  let isCorrect = false;
  let fallbackCoach =
    'Thứ tự hoặc ranh giới dòng trạng thái chưa khớp chuẩn. Thử chạy từng bước ở bảng mô phỏng bên trên hoặc xem Gợi ý nhé!';

  if (challenge.grading.kind === 'sequence') {
    const expectedLines = normalizeSequenceText(challenge.grading.expected);
    const actualLines = normalizeSequenceText(trimmed);
    isCorrect =
      expectedLines.length === actualLines.length &&
      expectedLines.every((line, idx) => line === actualLines[idx]);
  } else {
    const { source, target, edges, directed, minimumHops } = challenge.grading;
    const tokens = parsePathTokens(trimmed);
    const normSrc = source.trim().toUpperCase();
    const normDst = target.trim().toUpperCase();

    if (
      tokens.length >= 2 &&
      tokens[0] === normSrc &&
      tokens[tokens.length - 1] === normDst
    ) {
      let validEdges = true;
      for (let i = 0; i < tokens.length - 1; i++) {
        const u = tokens[i];
        const v = tokens[i + 1];
        const exists = edges.some(([eu, ev]) => {
          const a = eu.trim().toUpperCase();
          const b = ev.trim().toUpperCase();
          return (a === u && b === v) || (!directed && a === v && b === u);
        });
        if (!exists) {
          validEdges = false;
          fallbackCoach = `Không có cạnh hợp lệ từ ${u} sang ${v} trong đồ thị đã cho.`;
          break;
        }
      }
      if (validEdges) {
        if (tokens.length - 1 === minimumHops) {
          isCorrect = true;
        } else {
          fallbackCoach = `Đường đi hợp lệ nhưng dài ${tokens.length - 1} chặng; đường ngắn nhất chỉ tốn ${minimumHops} chặng.`;
        }
      }
    } else {
      fallbackCoach = `Tuyến đường cần bắt đầu tại ${normSrc} và kết thúc tại ${normDst}.`;
    }
  }

  if (isCorrect) {
    return { correct: true };
  }

  const normalizedInput = normalizeSequenceText(trimmed).join('\n');
  const matchedTrap = challenge.commonMistakeHints?.find(
    (trap) => normalizeSequenceText(trap.wrongAnswer).join('\n') === normalizedInput,
  );

  return {
    correct: false,
    coachMessage: matchedTrap?.coachMessage ?? fallbackCoach,
  };
}
