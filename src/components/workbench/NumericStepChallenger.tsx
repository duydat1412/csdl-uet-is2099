import React, { useState } from 'react';
import { Calculator, CheckCircle2, Lightbulb, RotateCcw } from 'lucide-react';
import { NumericStepChallenge } from '../../domain/types';
import { MathFormula } from '../common/MathFormula';
import { RichText } from '../common/RichText';

export interface NumericStepChallengerProps {
  challenge: NumericStepChallenge;
  savedAnswer?: string;
  isCompleted?: boolean;
  onSaveAnswer: (val: string) => void;
  onSolved: () => void;
}

export const NumericStepChallenger: React.FC<NumericStepChallengerProps> = ({
  challenge,
  savedAnswer,
  isCompleted = false,
  onSaveAnswer,
  onSolved,
}) => {
  const [rawInput, setRawInput] = useState<string>(savedAnswer ?? '');
  const [status, setStatus] = useState<'idle' | 'correct' | 'coach'>(
    isCompleted ? 'correct' : 'idle',
  );
  const [coachMessage, setCoachMessage] = useState<string>('');

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = rawInput.replace(',', '.').trim();
    const parsed = Number(normalized);
    onSaveAnswer(normalized);

    if (!normalized || Number.isNaN(parsed)) {
      setStatus('coach');
      setCoachMessage(
        'Hãy nhập một giá trị số (dùng dấu chấm `.` cho phần thập phân, ví dụ `0.1667`).',
      );
      return;
    }

    if (Math.abs(parsed - challenge.targetValue) <= challenge.tolerance) {
      setStatus('correct');
      setCoachMessage('');
      onSolved();
      return;
    }

    const matchedTrap = challenge.commonMistakeHints?.find(
      (trap) => Math.abs(parsed - trap.wrongValue) <= (trap.tolerance ?? challenge.tolerance),
    );

    setStatus('coach');
    if (matchedTrap) {
      setCoachMessage(matchedTrap.coachMessage);
    } else {
      const precHint =
        challenge.precision !== undefined
          ? ` (làm tròn khoảng ${challenge.precision} chữ số thập phân, sai số cho phép ±${challenge.tolerance})`
          : ` (sai số cho phép ±${challenge.tolerance})`;
      setCoachMessage(
        `Giá trị ${parsed} chưa khớp đáp án chuẩn${precHint}. Thử đối chiếu lại công thức ở Gợi ý hoặc tính thử ngay trên Bàn thực hành phía trên!`,
      );
    }
  };

  return (
    <div
      className="rounded-xl p-4 border space-y-3"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: status === 'correct' ? 'var(--success-border)' : 'var(--border-strong)',
      }}
    >
      <div className="flex items-start gap-2">
        <Calculator
          className="w-4 h-4 mt-0.5 shrink-0"
          style={{ color: status === 'correct' ? 'var(--success-text)' : 'var(--accent-primary)' }}
        />
        <div className="text-xs sm:text-sm font-semibold leading-relaxed">
          <RichText content={challenge.prompt} />
        </div>
      </div>

      <form onSubmit={handleCheck} className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 flex-1 min-w-[160px]">
          <input
            type="text"
            inputMode="decimal"
            value={rawInput}
            onChange={(e) => {
              setRawInput(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            placeholder="Nhập đáp số..."
            aria-label="Nhập đáp số bài tập"
            className="w-full px-3 py-2 rounded-lg border font-mono text-sm outline-none transition-colors"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          />
          {challenge.unitLabel && (
            <span className="text-xs font-mono shrink-0" style={{ color: 'var(--text-muted)' }}>
              {challenge.unitLabel}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer shrink-0 transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
        >
          Kiểm tra đáp số
        </button>

        {rawInput && (
          <button
            type="button"
            onClick={() => {
              setRawInput('');
              setStatus('idle');
              setCoachMessage('');
            }}
            title="Xóa số vừa nhập"
            className="p-2 rounded-lg border cursor-pointer"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </form>

      {status === 'coach' && coachMessage && (
        <div
          className="p-3 rounded-lg border text-xs sm:text-sm leading-relaxed flex items-start gap-2"
          style={{
            backgroundColor: 'var(--coach-bg)',
            borderColor: 'var(--coach-border)',
            color: 'var(--coach-text)',
          }}
        >
          <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
          <div>
            <RichText content={coachMessage} />
          </div>
        </div>
      )}

      {(status === 'correct' || isCompleted) && (
        <div
          className="p-3 rounded-lg border text-xs sm:text-sm space-y-2"
          style={{
            backgroundColor: 'var(--success-bg)',
            borderColor: 'var(--success-border)',
          }}
        >
          <div className="flex items-center gap-1.5 font-bold" style={{ color: 'var(--success-text)' }}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Chính xác! Bước tự tính này đã được ghi nhận hoàn thành.</span>
          </div>
          <MathFormula
            tex={challenge.solutionLatex.replace(/^\$\$\s*|\s*\$\$$/g, '').trim()}
            displayMode
          />
          <div style={{ color: 'var(--text-secondary)' }}>
            <RichText content={challenge.solutionSummary} />
          </div>
        </div>
      )}
    </div>
  );
};
