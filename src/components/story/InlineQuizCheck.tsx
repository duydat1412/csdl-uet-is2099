import React, { useState } from 'react';
import {
  CheckCircledIcon,
  LightningBoltIcon,
  QuestionMarkCircledIcon,
} from '@radix-ui/react-icons';
import { Radio, RadioGroup, RadioLabel } from '@/components/ui/liqui/radio-group';
import { QuizChallenge } from '../../domain/types';
import { RichText } from '../common/RichText';
import { Surface } from '../common/Surface';

export interface InlineQuizCheckProps {
  stepId: string;
  quiz: QuizChallenge;
  savedOptionId?: string;
  isCompleted: boolean;
  onSaveChoice: (optionId: string) => void;
  onSolved: () => void;
}

export const InlineQuizCheck: React.FC<InlineQuizCheckProps> = ({
  quiz,
  savedOptionId,
  isCompleted,
  onSaveChoice,
  onSolved,
}) => {
  const [selectedId, setSelectedId] = useState<string>(savedOptionId ?? '');
  const [submitted, setSubmitted] = useState<boolean>(Boolean(savedOptionId) || isCompleted);

  const chosenOption = quiz.options.find((o) => o.id === selectedId);
  const isCorrect = selectedId === quiz.correctOptionId;

  const handleSelect = (optId: string) => {
    setSelectedId(optId);
    setSubmitted(true);
    onSaveChoice(optId);
    if (optId === quiz.correctOptionId) {
      onSolved();
    }
  };

  return (
    <Surface
      className="mt-4 rounded-xl p-4 border"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex items-start gap-2 mb-3">
        <QuestionMarkCircledIcon
          className="w-4 h-4 mt-0.5 shrink-0"
          style={{ color: 'var(--accent-primary)' }}
          aria-hidden
        />
        <div className="text-sm font-semibold leading-relaxed">
          <RichText content={quiz.prompt} />
        </div>
      </div>

      <RadioGroup
        aria-label={quiz.prompt}
        value={selectedId}
        onValueChange={(nextId) => {
          if (typeof nextId === 'string' && nextId) {
            handleSelect(nextId);
          }
        }}
        className="gap-2"
      >
        {quiz.options.map((opt, idx) => {
          const isSelected = selectedId === opt.id;
          const optIsAnswer = opt.id === quiz.correctOptionId;

          let border = 'var(--border-subtle)';
          let bg = 'var(--bg-canvas)';

          if (submitted && isSelected) {
            border = optIsAnswer ? 'var(--success-border)' : 'var(--coach-border)';
            bg = optIsAnswer ? 'var(--success-bg)' : 'var(--coach-bg)';
          } else if (isSelected) {
            border = 'var(--accent-border)';
            bg = 'var(--accent-soft)';
          }

          return (
            <RadioLabel
              key={opt.id}
              className="w-full px-3.5 py-2.5 rounded-lg border transition-all flex items-start gap-2.5 cursor-pointer"
              style={{
                backgroundColor: bg,
                borderColor: border,
              }}
            >
              <Radio value={opt.id} className="mt-0.5 shrink-0" />
              <span
                className="tabular-nums text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  backgroundColor: isSelected ? 'var(--accent-primary)' : 'var(--bg-subtle)',
                  color: isSelected ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <div className="text-sm flex-1 min-w-0 leading-relaxed font-normal">
                <RichText content={opt.label} />
              </div>
              {submitted && isSelected && (
                optIsAnswer ? (
                  <CheckCircledIcon className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--success-text)' }} aria-hidden />
                ) : (
                  <LightningBoltIcon className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--coach-text)' }} aria-hidden />
                )
              )}
            </RadioLabel>
          );
        })}
      </RadioGroup>

      {submitted && chosenOption && (
        <div
          className="mt-3 p-3 rounded-lg border text-xs sm:text-sm leading-relaxed transition-opacity"
          style={{
            backgroundColor: isCorrect ? 'var(--success-bg)' : 'var(--coach-bg)',
            borderColor: isCorrect ? 'var(--success-border)' : 'var(--coach-border)',
            color: isCorrect ? 'var(--success-text)' : 'var(--coach-text)',
          }}
        >
          <div className="font-bold mb-0.5">
            {isCorrect
              ? 'Chính xác! Bước tiếp theo đã được mở khóa.'
              : 'Chưa khớp — cùng rà lại bẫy hay gặp và chọn thử lại nhé:'}
          </div>
          <RichText content={chosenOption.explanation} />
        </div>
      )}
    </Surface>
  );
};
