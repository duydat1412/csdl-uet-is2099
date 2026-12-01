import React, { useState } from 'react';
import { CheckCircledIcon, InfoCircledIcon, ResetIcon } from '@radix-ui/react-icons';
import { Surface } from '@/components/common/Surface';
import { Button } from '@/components/ui/liqui/button';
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
    <Surface
      className="rounded-xl p-4 space-y-3"
      style={{
        borderColor: status === 'correct' ? 'var(--success-border)' : 'var(--border-strong)',
      }}
    >
      <div className="flex items-start gap-2">
        <InfoCircledIcon
          className="w-4 h-4 mt-0.5 shrink-0"
          style={{ color: status === 'correct' ? 'var(--success-text)' : 'var(--accent-primary)' }}
          aria-hidden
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

        <Button type="submit" variant="accent" size="sm" className="text-xs sm:text-sm font-semibold cursor-pointer shrink-0">
          Kiểm tra đáp số
        </Button>

        {rawInput && (
          <Button
            type="button"
            variant="glass"
            size="sm"
            onClick={() => {
              setRawInput('');
              setStatus('idle');
              setCoachMessage('');
            }}
            title="Xóa số vừa nhập"
            aria-label="Xóa số vừa nhập"
            className="cursor-pointer"
          >
            <ResetIcon className="w-3.5 h-3.5" aria-hidden />
          </Button>
        )}
      </form>

      {status === 'coach' && coachMessage && (
        <Surface tone="coach" className="p-3 rounded-lg text-xs sm:text-sm leading-relaxed flex items-start gap-2">
          <InfoCircledIcon className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
          <div>
            <RichText content={coachMessage} />
          </div>
        </Surface>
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
            <CheckCircledIcon className="w-4 h-4 shrink-0" aria-hidden />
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
    </Surface>
  );
};
