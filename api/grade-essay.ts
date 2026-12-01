import { createGradeEssayHandler } from '../server/essay/gradeEssay.js';
import { assessWithGroq } from '../server/essay/groq.js';
import { findCnxhkhQuestionById } from '../src/courses/cnxhkh/questions.js';

export const runtime = 'nodejs';
export const maxDuration = 30;

function isGroqServerEnabled(): boolean {
  const flag = (process.env.GROQ_GRADING_ENABLED ?? '').trim().toLowerCase();
  const apiKey = (process.env.GROQ_API_KEY ?? '').trim();
  return flag === 'true' && apiKey.length > 0;
}

const handler = createGradeEssayHandler({
  enabled: isGroqServerEnabled(),
  getQuestion: findCnxhkhQuestionById,
  assess: ({ question, blockId, answer, signal }) =>
    assessWithGroq({ question, blockId, answer, signal }),
});

export default {
  fetch(request: Request): Promise<Response> {
    return handler(request);
  },
};
