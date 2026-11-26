import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ClipboardEdit, Lightbulb, RotateCcw } from 'lucide-react';
import { gradeTrace } from '../../domain/dsa/traceChallenge';
import { SequenceTraceChallenge } from '../../domain/types';
import { RichText } from '../common/RichText';

export interface DsaTraceChallengerProps {
  challenge: SequenceTraceChallenge;
  savedAnswer?: string;
  isCompleted?: boolean;
  onSaveAnswer: (answer: string) => void;
  onSolved: () => void;
}

export const DsaTraceChallenger: React.FC<DsaTraceChallengerProps> = ({
  challenge,
  savedAnswer,
  isCompleted = false,
  onSaveAnswer,
  onSolved,
}) => {
  const [text, setText] = useState<string>(savedAnswer ?? '');
  const [evaluation, setEvaluation] = useState<{
    checked: boolean;
    correct: boolean;
    coachMessage?: string;
  }>(() => {
    if (savedAnswer && savedAnswer.trim().length > 0) {
      const res = gradeTrace(challenge, savedAnswer);
      return { checked: true, correct: res.correct, coachMessage: res.coachMessage };
    }
    return isCompleted ? { checked: true, correct: true } : { checked: false, correct: false };
  });
  const reportedSolvedRef = useRef<boolean>(
    Boolean(isCompleted || (savedAnswer && gradeTrace(challenge, savedAnswer).correct)),
  );

  useEffect(() => {
    setText(savedAnswer ?? '');
    if (savedAnswer && savedAnswer.trim().length > 0) {
      const res = gradeTrace(challenge, savedAnswer);
      setEvaluation({ checked: true, correct: res.correct, coachMessage: res.coachMessage });
      reportedSolvedRef.current = Boolean(isCompleted || res.correct);
    } else if (isCompleted) {
      setEvaluation({ checked: true, correct: true });
      reportedSolvedRef.current = true;
    } else {
      setEvaluation({ checked: false, correct: false });
      reportedSolvedRef.current = false;
    }
  }, [savedAnswer, challenge, isCompleted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAnswer(text);
    const res = gradeTrace(challenge, text);
    setEvaluation({
      checked: true,
      correct: res.correct,
      coachMessage: res.coachMessage,
    });
    if (res.correct && !reportedSolvedRef.current) {
      reportedSolvedRef.current = true;
      onSolved();
    }
  };

  return (
    <div
      className="rounded-xl p-4 border space-y-3"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: evaluation.checked && evaluation.correct ? 'var(--success-border)' : 'var(--border-strong)',
      }}
    >
      <div className="flex items-start gap-2">
        <ClipboardEdit
          className="w-4 h-4 mt-0.5 shrink-0"
          style={{
            color:
              evaluation.checked && evaluation.correct
                ? 'var(--success-text)'
                : 'var(--accent-primary)',
          }}
        />
        <div className="text-xs sm:text-sm font-semibold leading-relaxed">
          <RichText content={challenge.prompt} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        <textarea
          rows={2}
          aria-label="Dãy trạng thái"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (evaluation.checked) {
              setEvaluation({ checked: false, correct: false });
            }
          }}
          placeholder="Nhập dãy khóa hoặc các bước cách nhau bởi dấu cách / xuống dòng..."
          className="w-full px-3 py-2 rounded-lg border font-mono text-xs sm:text-sm outline-none resize-y"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className="px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
          >
            Kiểm tra đáp án
          </button>
          {text && (
            <button
              type="button"
              onClick={() => {
                setText('');
                setEvaluation({ checked: false, correct: false });
              }}
              aria-label="Xóa dãy trạng thái"
              className="p-1.5 rounded-lg border cursor-pointer"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </form>

      {evaluation.checked && !evaluation.correct && evaluation.coachMessage && (
        <div
          role="status"
          className="p-3 rounded-lg border text-xs sm:text-sm leading-relaxed flex items-start gap-2"
          style={{
            backgroundColor: 'var(--coach-bg)',
            borderColor: 'var(--coach-border)',
            color: 'var(--coach-text)',
          }}
        >
          <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
          <div>
            <RichText content={evaluation.coachMessage} />
          </div>
        </div>
      )}

      {evaluation.checked && evaluation.correct && (
        <div
          role="status"
          className="p-3 rounded-lg border text-xs sm:text-sm space-y-1.5"
          style={{
            backgroundColor: 'var(--success-bg)',
            borderColor: 'var(--success-border)',
          }}
        >
          <div className="flex items-center gap-1.5 font-bold" style={{ color: 'var(--success-text)' }}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Chính xác! Dãy trạng thái khớp chuẩn lời giải tự luận.</span>
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>
            <RichText content={challenge.solutionSummary} />
          </div>
        </div>
      )}
    </div>
  );
};
