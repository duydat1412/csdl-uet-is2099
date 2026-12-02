import React, { useEffect, useRef, useState } from 'react';

export interface PhysicsNumericInputProps {
  value: number;
  onCommit: (nextValue: number) => void;
  scale?: number;
  displayDigits?: number;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  placeholder?: string;
}

function formatScaledValue(value: number, scale: number, digits: number): string {
  if (!Number.isFinite(value)) return '0';
  const scaled = value * scale;
  if (scaled === 0) return '0';
  const abs = Math.abs(scaled);
  if (abs >= 1e15 || abs < 1e-6) {
    return Number(scaled.toPrecision(digits)).toString();
  }
  return Number(scaled.toPrecision(digits)).toString();
}

function isCompleteNumericText(raw: string): { ok: true; value: number } | { ok: false } {
  const normalized = raw.replace(',', '.').trim();
  if (
    !normalized ||
    normalized === '-' ||
    normalized === '+' ||
    normalized === '.' ||
    normalized === '-.' ||
    normalized === '+.' ||
    normalized.endsWith('.') ||
    /[eE][+-]?$/.test(normalized)
  ) {
    return { ok: false };
  }
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return { ok: false };
  }
  return { ok: true, value: parsed };
}

/**
 * Text-backed numeric input that preserves intermediate states (`""`, `"-"`, `"-0."`, `"15.91550"`, `"1e200"`)
 * while typing via real keyboard events and commits only complete finite numbers.
 */
export const PhysicsNumericInput: React.FC<PhysicsNumericInputProps> = ({
  value,
  onCommit,
  scale = 1,
  displayDigits = 12,
  className = 'w-full min-w-0 px-2 py-1.5 rounded-lg border font-mono text-xs',
  style,
  ariaLabel,
  placeholder,
}) => {
  const [draft, setDraft] = useState<string>(() =>
    formatScaledValue(value, scale, displayDigits),
  );
  const lastCommittedRef = useRef<number>(value);

  useEffect(() => {
    if (!Object.is(value, lastCommittedRef.current)) {
      lastCommittedRef.current = value;
      setDraft(formatScaledValue(value, scale, displayDigits));
    }
  }, [value, scale, displayDigits]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setDraft(raw);
    const parsed = isCompleteNumericText(raw);
    if (parsed.ok) {
      const nextSi = parsed.value / scale;
      if (Number.isFinite(nextSi)) {
        lastCommittedRef.current = nextSi;
        onCommit(nextSi);
      }
    }
  };

  const handleBlur = () => {
    const parsed = isCompleteNumericText(draft);
    if (!parsed.ok) {
      setDraft(formatScaledValue(value, scale, displayDigits));
    }
  };

  return (
    <input
      type="text"
      inputMode="decimal"
      aria-label={ariaLabel}
      placeholder={placeholder}
      value={draft}
      onChange={handleChange}
      onBlur={handleBlur}
      className={className}
      style={style}
    />
  );
};
