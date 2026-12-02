import React, { useMemo, useState } from 'react';
import { Activity, Dice5, Sigma } from 'lucide-react';
import { Surface } from '@/components/common/Surface';
import { Button } from '@/components/ui/liqui/button';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/liqui/number-field';
import { Slider, SliderControl, SliderThumb, SliderTrack } from '@/components/ui/liqui/slider';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import {
  binomialCdf,
  binomialPmf,
  geometricCdf,
  geometricPmf,
  normalCdf,
  normalPdf,
  poissonCdf,
  poissonPmf,
  simulateCltSamples,
} from '../../domain/stats/distributionEngine';
import { NumericStepChallenge } from '../../domain/types';
import { MathFormula } from '../common/MathFormula';
import { NumericStepChallenger } from './NumericStepChallenger';

export type DistFamily = 'binomial' | 'poisson' | 'geometric' | 'normal' | 'clt';

export interface DistributionSimulatorWorkbenchProps {
  title?: string;
  caption?: string;
  presetFamily?: DistFamily;
  challenge?: NumericStepChallenge;
  savedAnswer?: string;
  isCompleted?: boolean;
  onSaveAnswer?: (val: string) => void;
  onSolved?: () => void;
}

export const DistributionSimulatorWorkbench: React.FC<DistributionSimulatorWorkbenchProps> = ({
  title = 'Mô phỏng Phân phối Xác suất & Định lý Giới hạn Trung tâm (CLT)',
  caption,
  presetFamily = 'normal',
  challenge,
  savedAnswer,
  isCompleted = false,
  onSaveAnswer,
  onSolved,
}) => {
  const [family, setFamily] = useState<DistFamily>(presetFamily);
  // Binomial / Geometric / Poisson params
  const [binN, setBinN] = useState<number>(12);
  const [probP, setProbP] = useState<number>(0.4);
  const [lambda, setLambda] = useState<number>(3.5);
  const [kMax, setKMax] = useState<number>(5);

  // Normal params
  const [mu, setMu] = useState<number>(0);
  const [sigma, setSigma] = useState<number>(1);
  const [boundA, setBoundA] = useState<number>(-1.96);
  const [boundB, setBoundB] = useState<number>(1.96);

  // CLT params
  const [cltPop, setCltPop] = useState<'exponential' | 'uniform'>('exponential');
  const [cltN, setCltN] = useState<number>(30);
  const [cltSeed, setCltSeed] = useState<number>(1052);

  const cltResult = useMemo(
    () =>
      simulateCltSamples({
        populationType: cltPop,
        sampleSize: cltN,
        numSamples: 200,
        seed: cltSeed,
      }),
    [cltPop, cltN, cltSeed],
  );

  // Discrete bars
  const discreteData = useMemo(() => {
    if (family === 'binomial') {
      const bars = Array.from({ length: binN + 1 }, (_, k) => ({
        k,
        p: binomialPmf(binN, probP, k),
      }));
      return {
        bars,
        cumProb: binomialCdf(binN, probP, kMax),
        mean: binN * probP,
        sd: Math.sqrt(binN * probP * (1 - probP)),
      };
    }
    if (family === 'poisson') {
      const maxK = Math.max(12, Math.ceil(lambda + 4 * Math.sqrt(lambda)));
      const bars = Array.from({ length: maxK + 1 }, (_, k) => ({
        k,
        p: poissonPmf(lambda, k),
      }));
      return {
        bars,
        cumProb: poissonCdf(lambda, kMax),
        mean: lambda,
        sd: Math.sqrt(lambda),
      };
    }
    const maxK = Math.min(18, Math.max(8, Math.ceil(3 / Math.max(0.1, probP))));
    const bars = Array.from({ length: maxK }, (_, i) => {
      const k = i + 1;
      return { k, p: geometricPmf(probP, k) };
    });
    return {
      bars,
      cumProb: geometricCdf(probP, Math.max(1, kMax)),
      mean: 1 / Math.max(0.01, probP),
      sd: Math.sqrt((1 - probP) / Math.max(0.0001, probP * probP)),
    };
  }, [family, binN, probP, lambda, kMax]);

  const loBound = Math.min(boundA, boundB);
  const hiBound = Math.max(boundA, boundB);
  const normalIntervalProb = useMemo(
    () => normalCdf(hiBound, mu, sigma) - normalCdf(loBound, mu, sigma),
    [loBound, hiBound, mu, sigma],
  );

  // Normal SVG path
  const normalSvg = useMemo(() => {
    const xMin = mu - 3.6 * sigma;
    const xMax = mu + 3.6 * sigma;
    const peak = normalPdf(mu, mu, sigma);
    const mapX = (x: number) => 25 + ((x - xMin) / (xMax - xMin)) * 450;
    const mapY = (y: number) => 145 - (y / Math.max(1e-6, peak)) * 115;
    const pts: string[] = [];
    const fillPts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = xMin + (i / 80) * (xMax - xMin);
      const px = mapX(x);
      const py = mapY(normalPdf(x, mu, sigma));
      pts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
      if (x >= loBound && x <= hiBound) {
        fillPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
      }
    }
    const startX = mapX(Math.max(xMin, loBound)).toFixed(1);
    const endX = mapX(Math.min(xMax, hiBound)).toFixed(1);
    const areaD =
      fillPts.length > 0 ? `M${startX},145 L${fillPts.join(' L')} L${endX},145 Z` : '';
    return { curveD: pts.join(' '), areaD, mapX };
  }, [mu, sigma, loBound, hiBound]);

  // CLT histogram bins
  const cltBins = useMemo(() => {
    const numBins = 16;
    const maxVal = cltPop === 'exponential' ? 2.5 : 1.0;
    const counts = Array(numBins).fill(0);
    for (const m of cltResult.sampleMeans) {
      const idx = Math.min(numBins - 1, Math.max(0, Math.floor((m / maxVal) * numBins)));
      counts[idx] += 1;
    }
    const peak = Math.max(1, ...counts);
    return { counts, peak, maxVal };
  }, [cltResult.sampleMeans, cltPop]);

  return (
    <div className="space-y-4">
      <Surface className="p-4 space-y-3">
        <Tabs
          value={family}
          onValueChange={(nextFamily) => {
            if (
              nextFamily === 'binomial' ||
              nextFamily === 'poisson' ||
              nextFamily === 'geometric' ||
              nextFamily === 'normal' ||
              nextFamily === 'clt'
            ) {
              setFamily(nextFamily);
            }
          }}
          className="space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm sm:text-base font-bold">{title}</h2>
              {caption && (
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  {caption}
                </p>
              )}
            </div>
            <div
              data-testid="distribution-tabs-scroll"
              className="w-full sm:w-auto max-w-full min-w-0 overflow-x-auto"
            >
              <TabsList aria-label="Họ phân phối xác suất" className="w-max">
                {(
                  [
                    { id: 'binomial', label: 'Nhị thức' },
                    { id: 'poisson', label: 'Poisson' },
                    { id: 'geometric', label: 'Hình học' },
                    { id: 'normal', label: 'Chuẩn N(μ,σ²)' },
                    { id: 'clt', label: 'Lab CLT' },
                  ] as const
                ).map((tab) => (
                  <TabsTab key={tab.id} value={tab.id} className="text-xs px-2.5 py-1 cursor-pointer">
                    {tab.label}
                  </TabsTab>
                ))}
                <TabsIndicator />
              </TabsList>
            </div>
          </div>

          {(['binomial', 'poisson', 'geometric'] as const).map((discreteTab) => (
            <TabsPanel key={discreteTab} keepMounted value={discreteTab} className="pt-0">
              {family === discreteTab && (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {family === 'binomial' && (
                <div className="p-2 rounded-lg border space-y-1.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                  <div className="flex justify-between font-semibold"><span>Số phép thử n</span><span className="font-mono tabular-nums">{binN}</span></div>
                  <Slider min={2} max={30} step={1} value={binN} onValueChange={(v) => { if (typeof v === 'number') setBinN(v); }}>
                    <SliderControl><SliderTrack><SliderThumb aria-label="Số phép thử n" /></SliderTrack></SliderControl>
                  </Slider>
                </div>
              )}
              {(family === 'binomial' || family === 'geometric') && (
                <div className="p-2 rounded-lg border space-y-1.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                  <div className="flex justify-between font-semibold"><span>Xác suất p</span><span className="font-mono tabular-nums">{probP.toFixed(2)}</span></div>
                  <Slider min={0.05} max={0.95} step={0.05} value={probP} onValueChange={(v) => { if (typeof v === 'number') setProbP(v); }}>
                    <SliderControl><SliderTrack><SliderThumb aria-label="Xác suất p" /></SliderTrack></SliderControl>
                  </Slider>
                </div>
              )}
              {family === 'poisson' && (
                <div className="p-2 rounded-lg border space-y-1.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                  <div className="flex justify-between font-semibold"><span>Trung bình λ</span><span className="font-mono tabular-nums">{lambda.toFixed(1)}</span></div>
                  <Slider min={0.5} max={12} step={0.5} value={lambda} onValueChange={(v) => { if (typeof v === 'number') setLambda(v); }}>
                    <SliderControl><SliderTrack><SliderThumb aria-label="Trung bình λ" /></SliderTrack></SliderControl>
                  </Slider>
                </div>
              )}
              <div className="p-2 rounded-lg border space-y-1.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div className="flex justify-between font-semibold"><span>Ngưỡng k ≤</span><span className="font-mono tabular-nums">{kMax}</span></div>
                <Slider min={0} max={20} step={1} value={kMax} onValueChange={(v) => { if (typeof v === 'number') setKMax(v); }}>
                  <SliderControl><SliderTrack><SliderThumb aria-label="Ngưỡng k" /></SliderTrack></SliderControl>
                </Slider>
              </div>
            </div>

            <svg viewBox="0 0 500 155" className="w-full h-36 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
              {(() => {
                const maxP = Math.max(0.05, ...discreteData.bars.map((b) => b.p));
                const w = 450 / Math.max(1, discreteData.bars.length);
                return discreteData.bars.map((bar, idx) => {
                  const h = (bar.p / maxP) * 110;
                  const x = 25 + idx * w + 2;
                  const inTail = bar.k <= kMax;
                  return (
                    <g key={bar.k}>
                      <rect
                        x={x}
                        y={130 - h}
                        width={Math.max(4, w - 4)}
                        height={Math.max(1, h)}
                        rx={2}
                        fill={inTail ? 'var(--accent-primary)' : 'var(--border-strong)'}
                      />
                      {discreteData.bars.length <= 20 && (
                        <text x={x + Math.max(4, w - 4) / 2} y={146} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.7}>
                          {bar.k}
                        </text>
                      )}
                    </g>
                  );
                });
              })()}
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs p-2.5 rounded-lg border font-mono" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <span>P(X ≤ {kMax}) = <strong>{discreteData.cumProb.toFixed(4)}</strong></span>
              <span>E(X) = {discreteData.mean.toFixed(2)} · SD(X) = {discreteData.sd.toFixed(2)}</span>
            </div>
          </div>
              )}
            </TabsPanel>
          ))}

          <TabsPanel keepMounted value="normal" className="pt-0">
            {family === 'normal' && (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 text-xs">
              <div className="p-2 rounded-lg border space-y-1 min-w-0" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold block">μ (Trung bình)</span>
                <NumberField value={mu} step={1} onValueChange={(v) => { if (typeof v === 'number' && Number.isFinite(v)) setMu(v); }}>
                  <NumberFieldGroup className="w-full">
                    <NumberFieldDecrement aria-label="Giảm μ" className="w-8 sm:w-9" />
                    <NumberFieldInput aria-label="μ (Trung bình)" className="px-2 sm:px-2.5" />
                    <NumberFieldIncrement aria-label="Tăng μ" className="w-8 sm:w-9" />
                  </NumberFieldGroup>
                </NumberField>
              </div>
              <div className="p-2 rounded-lg border space-y-1 min-w-0" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold block">σ (Độ lệch chuẩn)</span>
                <NumberField value={sigma} min={0.1} step={0.5} onValueChange={(v) => { if (typeof v === 'number' && Number.isFinite(v)) setSigma(Math.max(0.1, v)); }}>
                  <NumberFieldGroup className="w-full">
                    <NumberFieldDecrement aria-label="Giảm σ" className="w-8 sm:w-9" />
                    <NumberFieldInput aria-label="σ (Độ lệch chuẩn)" className="px-2 sm:px-2.5" />
                    <NumberFieldIncrement aria-label="Tăng σ" className="w-8 sm:w-9" />
                  </NumberFieldGroup>
                </NumberField>
              </div>
              <div className="p-2 rounded-lg border space-y-1 min-w-0" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold block">Cận dưới a</span>
                <NumberField value={boundA} step={0.1} onValueChange={(v) => { if (typeof v === 'number' && Number.isFinite(v)) setBoundA(v); }}>
                  <NumberFieldGroup className="w-full">
                    <NumberFieldDecrement aria-label="Giảm cận dưới a" className="w-8 sm:w-9" />
                    <NumberFieldInput aria-label="Cận dưới a" className="px-2 sm:px-2.5" />
                    <NumberFieldIncrement aria-label="Tăng cận dưới a" className="w-8 sm:w-9" />
                  </NumberFieldGroup>
                </NumberField>
              </div>
              <div className="p-2 rounded-lg border space-y-1 min-w-0" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold block">Cận trên b</span>
                <NumberField value={boundB} step={0.1} onValueChange={(v) => { if (typeof v === 'number' && Number.isFinite(v)) setBoundB(v); }}>
                  <NumberFieldGroup className="w-full">
                    <NumberFieldDecrement aria-label="Giảm cận trên b" className="w-8 sm:w-9" />
                    <NumberFieldInput aria-label="Cận trên b" className="px-2 sm:px-2.5" />
                    <NumberFieldIncrement aria-label="Tăng cận trên b" className="w-8 sm:w-9" />
                  </NumberFieldGroup>
                </NumberField>
              </div>
            </div>

            <svg viewBox="0 0 500 165" className="w-full h-40 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
              {normalSvg.areaD && <path d={normalSvg.areaD} fill="var(--accent-soft)" />}
              <path d={normalSvg.curveD} fill="none" stroke="var(--accent-primary)" strokeWidth={2.5} />
              <line x1={25} y1={145} x2={475} y2={145} stroke="currentColor" strokeOpacity={0.25} />
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <div className="inline-flex items-center gap-1.5">
                <Sigma className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                <MathFormula
                  tex={`P(${loBound.toFixed(2)} \\le X \\le ${hiBound.toFixed(2)}) = ${normalIntervalProb.toFixed(4)}`}
                />
              </div>
              <span className="font-mono">
                Z = [{((loBound - mu) / sigma).toFixed(2)}, {((hiBound - mu) / sigma).toFixed(2)}]
              </span>
            </div>
          </div>
            )}
          </TabsPanel>

          <TabsPanel keepMounted value="clt" className="pt-0">
            {family === 'clt' && (
          <div className="space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold">Tổng thể gốc:</span>
                {(['exponential', 'uniform'] as const).map((pop) => (
                  <button
                    key={pop}
                    type="button"
                    onClick={() => setCltPop(pop)}
                    className="px-2.5 py-1 rounded-md border font-semibold cursor-pointer"
                    style={{
                      backgroundColor: cltPop === pop ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      color: cltPop === pop ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      borderColor: cltPop === pop ? 'var(--accent-border)' : 'var(--border-subtle)',
                    }}
                  >
                    {pop === 'exponential' ? 'Lệch phải mạnh (Exp)' : 'Đều (Uniform)'}
                  </button>
                ))}
              </div>

              <Button
                type="button"
                variant="accent"
                size="sm"
                onClick={() => setCltSeed((s) => s + 17)}
                className="text-xs font-semibold cursor-pointer"
              >
                <Dice5 className="w-3.5 h-3.5" aria-hidden />
                <span>Gieo 200 mẫu mới</span>
              </Button>
            </div>

            <div className="flex items-center gap-3 p-2 rounded-lg border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <span className="font-semibold shrink-0 tabular-nums">Cỡ mẫu n = {cltN}:</span>
              <Slider
                min={2}
                max={60}
                step={1}
                value={cltN}
                onValueChange={(v) => {
                  if (typeof v === 'number') setCltN(v);
                }}
                className="flex-1"
              >
                <SliderControl>
                  <SliderTrack>
                    <SliderThumb aria-label="Cỡ mẫu CLT n" />
                  </SliderTrack>
                </SliderControl>
              </Slider>
            </div>

            <svg viewBox="0 0 480 140" className="w-full h-32 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
              {cltBins.counts.map((cnt, idx) => {
                const w = 440 / cltBins.counts.length;
                const h = (cnt / cltBins.peak) * 100;
                return (
                  <rect
                    key={idx}
                    x={20 + idx * w + 1.5}
                    y={120 - h}
                    width={Math.max(4, w - 3)}
                    height={Math.max(1, h)}
                    rx={2}
                    fill="var(--accent-primary)"
                    fillOpacity={0.85}
                  />
                );
              })}
              <line x1={20} y1={120} x2={460} y2={120} stroke="currentColor" strokeOpacity={0.25} />
            </svg>

            <div className="p-2.5 rounded-lg border flex flex-wrap justify-between gap-2 font-mono" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <span className="inline-flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                SE lý thuyết = σ/√n = {cltResult.theoreticalSe.toFixed(3)}
              </span>
              <span>SE thực nghiệm = {cltResult.empiricalSe.toFixed(3)}</span>
            </div>
          </div>
            )}
          </TabsPanel>
        </Tabs>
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
