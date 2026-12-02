import React, { useMemo, useState } from 'react';
import { GitBranch, Grid3X3 } from 'lucide-react';
import { Surface } from '@/components/common/Surface';
import { Checkbox, CheckboxLabel } from '@/components/ui/liqui/checkbox';
import { Slider, SliderControl, SliderThumb, SliderTrack } from '@/components/ui/liqui/slider';
import { computeBayesDiagnostic, updateSequentialBayes } from '../../domain/stats/bayesEngine';
import { NumericStepChallenge } from '../../domain/types';
import { MathFormula } from '../common/MathFormula';
import { NumericStepChallenger } from './NumericStepChallenger';

export interface BayesExplorerWorkbenchProps {
  title?: string;
  caption?: string;
  initialPrior?: number;
  initialSensitivity?: number;
  initialFpr?: number;
  challenge?: NumericStepChallenge;
  savedAnswer?: string;
  isCompleted?: boolean;
  onSaveAnswer?: (val: string) => void;
  onSolved?: () => void;
}

export const BayesExplorerWorkbench: React.FC<BayesExplorerWorkbenchProps> = ({
  title = 'Trình Khám phá Bayes & Tần suất Tự nhiên (Natural Frequency)',
  caption,
  initialPrior = 0.01,
  initialSensitivity = 0.99,
  initialFpr = 0.05,
  challenge,
  savedAnswer,
  isCompleted = false,
  onSaveAnswer,
  onSolved,
}) => {
  const [prior, setPrior] = useState<number>(initialPrior);
  const [sensitivity, setSensitivity] = useState<number>(initialSensitivity);
  const [fpr, setFpr] = useState<number>(initialFpr);
  const [secondPositive, setSecondPositive] = useState<boolean>(false);

  const diag = useMemo(
    () =>
      computeBayesDiagnostic({
        prior,
        sensitivity,
        falsePositiveRate: fpr,
        populationSize: 1000,
      }),
    [prior, sensitivity, fpr],
  );

  const seq = useMemo(
    () =>
      updateSequentialBayes(
        prior,
        sensitivity,
        fpr,
        secondPositive ? ['positive', 'positive'] : ['positive'],
      ),
    [prior, sensitivity, fpr, secondPositive],
  );

  // Build 100 waffle cells representing 1,000 people (1 cell = 10 people)
  const cells = useMemo(() => {
    const tpCells = Math.round(diag.counts.truePositive / 10);
    const fnCells = Math.round(diag.counts.falseNegative / 10);
    const fpCells = Math.round(diag.counts.falsePositive / 10);
    return Array.from({ length: 100 }, (_, i) => {
      if (i < tpCells) return 'tp';
      if (i < tpCells + fnCells) return 'fn';
      if (i < tpCells + fnCells + fpCells) return 'fp';
      return 'tn';
    });
  }, [diag]);

  const currentPosterior = seq[seq.length - 1]?.posterior ?? diag.ppv;

  return (
    <div className="space-y-4">
      <Surface className="p-4 space-y-3">
        <div>
          <h2 className="text-sm sm:text-base font-bold">{title}</h2>
          {caption && (
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {caption}
            </p>
          )}
        </div>

        {/* Interactive Parameter Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-2.5 rounded-xl border space-y-1.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
            <div className="flex justify-between font-semibold">
              <span>Tỷ lệ gốc P(B)</span>
              <span className="font-mono tabular-nums">{(prior * 100).toFixed(1)}%</span>
            </div>
            <Slider
              min={0.005}
              max={0.5}
              step={0.005}
              value={prior}
              onValueChange={(v) => {
                if (typeof v === 'number') setPrior(v);
              }}
            >
              <SliderControl>
                <SliderTrack>
                  <SliderThumb aria-label="Tỷ lệ gốc P(B)" />
                </SliderTrack>
              </SliderControl>
            </Slider>
          </div>

          <div className="p-2.5 rounded-xl border space-y-1.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
            <div className="flex justify-between font-semibold">
              <span>Độ nhạy P(+ | B)</span>
              <span className="font-mono tabular-nums">{(sensitivity * 100).toFixed(1)}%</span>
            </div>
            <Slider
              min={0.5}
              max={0.995}
              step={0.005}
              value={sensitivity}
              onValueChange={(v) => {
                if (typeof v === 'number') setSensitivity(v);
              }}
            >
              <SliderControl>
                <SliderTrack>
                  <SliderThumb aria-label="Độ nhạy P(+ | B)" />
                </SliderTrack>
              </SliderControl>
            </Slider>
          </div>

          <div className="p-2.5 rounded-xl border space-y-1.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
            <div className="flex justify-between font-semibold">
              <span>Dương giả P(+ | Bᶜ)</span>
              <span className="font-mono tabular-nums">{(fpr * 100).toFixed(1)}%</span>
            </div>
            <Slider
              min={0.005}
              max={0.3}
              step={0.005}
              value={fpr}
              onValueChange={(v) => {
                if (typeof v === 'number') setFpr(v);
              }}
            >
              <SliderControl>
                <SliderTrack>
                  <SliderThumb aria-label="Dương giả P(+ | Bᶜ)" />
                </SliderTrack>
              </SliderControl>
            </Slider>
          </div>
        </div>

        {/* Dual Natural Frequency Waffle + Decision Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
          <div className="p-3 rounded-xl border space-y-2" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <Grid3X3 className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>Lưới Tần suất Tự nhiên (1.000 người · 1 ô = 10 người)</span>
            </div>
            <div className="grid grid-cols-10 gap-1">
              {cells.map((kind, i) => {
                const bg =
                  kind === 'tp'
                    ? 'var(--accent-primary)'
                    : kind === 'fn'
                      ? 'var(--border-strong)'
                      : kind === 'fp'
                        ? 'var(--coach-border)'
                        : 'var(--bg-subtle)';
                return <div key={i} className="h-3 rounded-xs" style={{ backgroundColor: bg }} title={kind.toUpperCase()} />;
              })}
            </div>
            <div className="flex flex-wrap gap-3 text-[11px] font-mono">
              <span style={{ color: 'var(--accent-primary)' }}>TP: {diag.counts.truePositive.toFixed(1)}</span>
              <span style={{ color: 'var(--coach-text)' }}>FP: {diag.counts.falsePositive.toFixed(1)}</span>
              <span style={{ color: 'var(--text-muted)' }}>TN: {diag.counts.trueNegative.toFixed(1)}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl border space-y-2.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span>Xác suất Hậu nghiệm Bayes</span>
              </span>
              <span className="font-mono text-sm" style={{ color: 'var(--accent-primary)' }}>
                {(currentPosterior * 100).toFixed(2)}%
              </span>
            </div>

            <MathFormula
              tex={`P(B \\mid +) = \\frac{${(prior * sensitivity).toFixed(4)}}{${diag.pPositive.toFixed(4)}} = ${diag.ppv.toFixed(4)}`}
              displayMode
            />

            <CheckboxLabel className="text-xs font-semibold cursor-pointer">
              <Checkbox
                checked={secondPositive}
                onCheckedChange={(checked) => setSecondPositive(Boolean(checked))}
              />
              <span>Cập nhật nối tiếp: Dương tính lần 2 độc lập (+)</span>
            </CheckboxLabel>
          </div>
        </div>
      </Surface>

      {challenge && onSaveAnswer && onSolved && (
        <NumericStepChallenger
          challenge={challenge}
          savedAnswer={savedAnswer}
          isCompleted={isCompleted}
          onSaveAnswer={onSaveAnswer}
          onSolved={onSolved}
        />
      )}
    </div>
  );
};
