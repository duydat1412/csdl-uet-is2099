import React, { useMemo, useState } from 'react';
import { CheckCircle2, ShieldAlert, Table } from 'lucide-react';
import { Surface } from '@/components/common/Surface';
import { Button } from '@/components/ui/liqui/button';
import { Checkbox, CheckboxLabel } from '@/components/ui/liqui/checkbox';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/liqui/number-field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/liqui/select';
import { Slider, SliderControl, SliderThumb, SliderTrack } from '@/components/ui/liqui/slider';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import {
  computeChiSquareIndependence,
  computeOneMeanInference,
  normalCdf,
  normalQuantile,
  studentTPdf,
} from '../../domain/stats/distributionEngine';
import { NumericStepChallenge } from '../../domain/types';
import { MathFormula } from '../common/MathFormula';
import { NumericStepChallenger } from './NumericStepChallenger';

export type InferenceLabMode = 'ci' | 'hypothesis' | 'power' | 'chisq';

export interface InferenceCIWorkbenchProps {
  title?: string;
  caption?: string;
  presetMode?: InferenceLabMode;
  challenge?: NumericStepChallenge;
  savedAnswer?: string;
  isCompleted?: boolean;
  onSaveAnswer?: (val: string) => void;
  onSolved?: () => void;
}

export const InferenceCIWorkbench: React.FC<InferenceCIWorkbenchProps> = ({
  title = 'Phòng Lab Suy diễn: Khoảng Tin cậy, Kiểm định Z/t, Power & χ²',
  caption,
  presetMode = 'hypothesis',
  challenge,
  savedAnswer,
  isCompleted = false,
  onSaveAnswer,
  onSolved,
}) => {
  const [mode, setMode] = useState<InferenceLabMode>(presetMode);
  const [sampleMean, setSampleMean] = useState<number>(105);
  const [mu0, setMu0] = useState<number>(100);
  const [sampleS, setSampleS] = useState<number>(10);
  const [sampleN, setSampleN] = useState<number>(25);
  const [confLevel, setConfLevel] = useState<number>(0.95);
  const [alternative, setAlternative] = useState<'two-sided' | 'greater' | 'less'>('two-sided');
  const [knownSigma, setKnownSigma] = useState<boolean>(false);

  // Power & Alpha/Beta state
  const [alpha, setAlpha] = useState<number>(0.05);
  const [effectD, setEffectD] = useState<number>(2.5);

  // 2x2 Chi-square table (Kristen Gilbert style default!)
  const [cellA, setCellA] = useState<number>(40);
  const [cellB, setCellB] = useState<number>(217);
  const [cellC, setCellC] = useState<number>(34);
  const [cellD, setCellD] = useState<number>(1350);

  const inf = useMemo(
    () =>
      computeOneMeanInference({
        sampleMean,
        mu0,
        s: sampleS,
        n: sampleN,
        confidenceLevel: confLevel,
        alternative,
        knownSigma,
      }),
    [sampleMean, mu0, sampleS, sampleN, confLevel, alternative, knownSigma],
  );

  const powerMetrics = useMemo(() => {
    const zCrit = normalQuantile(1 - alpha / 2);
    const beta = Math.max(0, Math.min(1, normalCdf(zCrit - effectD) - normalCdf(-zCrit - effectD)));
    return { zCrit, beta, power: 1 - beta };
  }, [alpha, effectD]);

  const chiSqResult = useMemo(
    () =>
      computeChiSquareIndependence([
        [cellA, cellB],
        [cellC, cellD],
      ]),
    [cellA, cellB, cellC, cellD],
  );

  // Deterministic 20 CI samples SVG for intuition
  const twentyCIs = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => {
      // Deterministic pseudo-z offsets matching ~95% capture (~19/20)
      const zSample = Math.sin(i * 1.93 + 0.5) * 1.6 + (i === 13 ? 0.65 : 0);
      const center = mu0 + zSample * inf.se;
      const lo = center - inf.marginOfError;
      const hi = center + inf.marginOfError;
      const captures = lo <= mu0 && mu0 <= hi;
      return { lo, hi, captures };
    });
  }, [mu0, inf.se, inf.marginOfError]);

  const rejectNull = inf.pValue < 1 - confLevel;

  return (
    <div className="space-y-4">
      <Surface className="p-4 space-y-3">
        <Tabs
          value={mode}
          onValueChange={(nextMode) => {
            if (
              nextMode === 'ci' ||
              nextMode === 'hypothesis' ||
              nextMode === 'power' ||
              nextMode === 'chisq'
            ) {
              setMode(nextMode);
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
              data-testid="inference-tabs-scroll"
              className="w-full sm:w-auto max-w-full min-w-0 overflow-x-auto"
            >
              <TabsList aria-label="Chế độ Suy luận Thống kê" className="w-max">
                {(
                  [
                    { id: 'ci', label: 'Khoảng Tin cậy' },
                    { id: 'hypothesis', label: 'Kiểm định Z/t' },
                    { id: 'power', label: 'Sai lầm α / β' },
                    { id: 'chisq', label: 'Kiểm định χ² 2×2' },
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

          {(['ci', 'hypothesis'] as const).map((infTab) => (
            <TabsPanel key={infTab} keepMounted value={infTab} className="pt-0">
              {mode === infTab && (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
              <div className="p-2 rounded-lg border space-y-1 min-w-0" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold block">Trung bình mẫu x̄</span>
                <NumberField value={sampleMean} step={0.5} onValueChange={(v) => { if (typeof v === 'number' && Number.isFinite(v)) setSampleMean(v); }}>
                  <NumberFieldGroup className="w-full">
                    <NumberFieldDecrement aria-label="Giảm x̄" className="w-8 sm:w-9" />
                    <NumberFieldInput aria-label="Trung bình mẫu x̄" className="px-2 sm:px-2.5" />
                    <NumberFieldIncrement aria-label="Tăng x̄" className="w-8 sm:w-9" />
                  </NumberFieldGroup>
                </NumberField>
              </div>
              <div className="p-2 rounded-lg border space-y-1 min-w-0" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold block">Giả thuyết μ₀</span>
                <NumberField value={mu0} step={0.5} onValueChange={(v) => { if (typeof v === 'number' && Number.isFinite(v)) setMu0(v); }}>
                  <NumberFieldGroup className="w-full">
                    <NumberFieldDecrement aria-label="Giảm μ₀" className="w-8 sm:w-9" />
                    <NumberFieldInput aria-label="Giả thuyết μ₀" className="px-2 sm:px-2.5" />
                    <NumberFieldIncrement aria-label="Tăng μ₀" className="w-8 sm:w-9" />
                  </NumberFieldGroup>
                </NumberField>
              </div>
              <div className="p-2 rounded-lg border space-y-1 min-w-0" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold block">{knownSigma ? 'Độ lệch σ' : 'Độ lệch mẫu s'}</span>
                <NumberField value={sampleS} min={0.1} step={0.5} onValueChange={(v) => { if (typeof v === 'number' && Number.isFinite(v)) setSampleS(Math.max(0.1, v)); }}>
                  <NumberFieldGroup className="w-full">
                    <NumberFieldDecrement aria-label="Giảm độ lệch" className="w-8 sm:w-9" />
                    <NumberFieldInput aria-label={knownSigma ? 'Độ lệch σ' : 'Độ lệch mẫu s'} className="px-2 sm:px-2.5" />
                    <NumberFieldIncrement aria-label="Tăng độ lệch" className="w-8 sm:w-9" />
                  </NumberFieldGroup>
                </NumberField>
              </div>
              <div className="p-2 rounded-lg border space-y-1 min-w-0" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold block">Cỡ mẫu n</span>
                <NumberField value={sampleN} min={2} max={500} step={1} onValueChange={(v) => { if (typeof v === 'number' && Number.isFinite(v)) setSampleN(Math.max(2, Math.round(v))); }}>
                  <NumberFieldGroup className="w-full">
                    <NumberFieldDecrement aria-label="Giảm n" className="w-8 sm:w-9" />
                    <NumberFieldInput aria-label="Cỡ mẫu n" className="px-2 sm:px-2.5" />
                    <NumberFieldIncrement aria-label="Tăng n" className="w-8 sm:w-9" />
                  </NumberFieldGroup>
                </NumberField>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1">
                <span className="font-semibold">Độ tin cậy:</span>
                {[0.9, 0.95, 0.99].map((lvl) => (
                  <Button
                    key={lvl}
                    type="button"
                    variant={confLevel === lvl ? 'accent' : 'glass'}
                    size="sm"
                    onClick={() => setConfLevel(lvl)}
                    className="font-mono text-xs cursor-pointer"
                  >
                    {Math.round(lvl * 100)}%
                  </Button>
                ))}
              </div>

              {mode === 'hypothesis' && (
                <Select
                  value={alternative}
                  onValueChange={(val) => {
                    if (val === 'two-sided' || val === 'greater' || val === 'less') {
                      setAlternative(val);
                    }
                  }}
                >
                  <SelectTrigger aria-label="Giả thuyết đối Hₐ" className="min-w-[200px] cursor-pointer">
                    <SelectValue>
                      {alternative === 'two-sided'
                        ? 'Hₐ: μ ≠ μ₀ (2 đuôi)'
                        : alternative === 'greater'
                          ? 'Hₐ: μ > μ₀ (đuôi phải)'
                          : 'Hₐ: μ < μ₀ (đuôi trái)'}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="two-sided">Hₐ: μ ≠ μ₀ (2 đuôi)</SelectItem>
                    <SelectItem value="greater">Hₐ: μ &gt; μ₀ (đuôi phải)</SelectItem>
                    <SelectItem value="less">Hₐ: μ &lt; μ₀ (đuôi trái)</SelectItem>
                  </SelectContent>
                </Select>
              )}

              <CheckboxLabel className="text-xs font-semibold cursor-pointer">
                <Checkbox checked={knownSigma} onCheckedChange={(c) => setKnownSigma(Boolean(c))} />
                <span>Biết trước σ (dùng Z)</span>
              </CheckboxLabel>
            </div>

            {mode === 'ci' ? (
              <>
                <svg viewBox="0 0 480 140" className="w-full h-36 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                  <line x1={240} y1={10} x2={240} y2={130} stroke="var(--accent-primary)" strokeDasharray="4,3" strokeWidth={1.5} />
                  {twentyCIs.map((ci, idx) => {
                    const span = Math.max(1e-3, 3.5 * inf.marginOfError);
                    const mapX = (v: number) => 240 + ((v - mu0) / span) * 200;
                    const y = 14 + idx * 5.8;
                    return (
                      <line
                        key={idx}
                        x1={Math.max(15, mapX(ci.lo))}
                        y1={y}
                        x2={Math.min(465, mapX(ci.hi))}
                        y2={y}
                        stroke={ci.captures ? 'var(--success-text)' : 'var(--coach-text)'}
                        strokeWidth={2.5}
                      />
                    );
                  })}
                </svg>
                <div className="p-2.5 rounded-lg border space-y-1" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                  <MathFormula
                    tex={`CI_{${Math.round(confLevel * 100)}\\%} = ${sampleMean.toFixed(2)} \\pm ${inf.criticalValue.toFixed(3)} \\cdot ${inf.se.toFixed(3)} = [${inf.ciLow.toFixed(3)},\\; ${inf.ciHigh.toFixed(3)}]`}
                    displayMode
                  />
                </div>
              </>
            ) : (
              <>
                <svg viewBox="0 0 480 135" className="w-full h-32 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                  {(() => {
                    const mapX = (t: number) => 240 + (Math.max(-4.5, Math.min(4.5, t)) / 4.5) * 210;
                    const mapY = (d: number) => 115 - (d / 0.42) * 95;
                    const pts: string[] = [];
                    for (let i = 0; i <= 80; i++) {
                      const t = -4.5 + (i / 80) * 9;
                      pts.push(`${i === 0 ? 'M' : 'L'}${mapX(t).toFixed(1)},${mapY(studentTPdf(t, inf.df)).toFixed(1)}`);
                    }
                    const statX = mapX(inf.statistic);
                    return (
                      <>
                        <line x1={25} y1={115} x2={455} y2={115} stroke="currentColor" strokeOpacity={0.25} />
                        <path d={pts.join(' ')} fill="none" stroke="var(--accent-primary)" strokeWidth={2.2} />
                        <line x1={statX} y1={20} x2={statX} y2={115} stroke="var(--coach-text)" strokeWidth={2.5} />
                        <circle cx={statX} cy={115} r={4} fill="var(--coach-text)" />
                      </>
                    );
                  })()}
                </svg>
                <div
                  className="p-3 rounded-lg border space-y-1"
                  style={{
                    backgroundColor: rejectNull ? 'var(--success-bg)' : 'var(--coach-bg)',
                    borderColor: rejectNull ? 'var(--success-border)' : 'var(--coach-border)',
                  }}
                >
                  <div className="flex flex-wrap justify-between font-mono font-bold">
                    <span>{knownSigma ? 'z' : 't'} = {inf.statistic.toFixed(3)} (df = {Number.isFinite(inf.df) ? inf.df : '∞'})</span>
                    <span>p-value = {inf.pValue.toFixed(4)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold" style={{ color: rejectNull ? 'var(--success-text)' : 'var(--coach-text)' }}>
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {rejectNull
                        ? `Vì p = ${inf.pValue.toFixed(4)} < α = ${(1 - confLevel).toFixed(2)} ⇒ Đủ bằng chứng thống kê bác bỏ H₀.`
                        : `Vì p = ${inf.pValue.toFixed(4)} ≥ α = ${(1 - confLevel).toFixed(2)} ⇒ Chưa đủ bằng chứng bác bỏ H₀.`}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
              )}
            </TabsPanel>
          ))}

          <TabsPanel keepMounted value="power" className="pt-0">
            {mode === 'power' && (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="p-2.5 rounded-lg border space-y-1.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div className="flex justify-between font-semibold">
                  <span>Mức ý nghĩa α (Sai lầm Loại I)</span>
                  <span className="font-mono tabular-nums">{alpha.toFixed(2)}</span>
                </div>
                <Slider min={0.01} max={0.15} step={0.01} value={alpha} onValueChange={(v) => { if (typeof v === 'number') setAlpha(v); }}>
                  <SliderControl><SliderTrack><SliderThumb aria-label="Mức ý nghĩa α" /></SliderTrack></SliderControl>
                </Slider>
              </div>

              <div className="p-2.5 rounded-lg border space-y-1.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div className="flex justify-between font-semibold">
                  <span>Độ lớn hiệu ứng chuẩn hóa (Δ/SE)</span>
                  <span className="font-mono tabular-nums">{effectD.toFixed(1)}</span>
                </div>
                <Slider min={0.5} max={4.5} step={0.1} value={effectD} onValueChange={(v) => { if (typeof v === 'number') setEffectD(v); }}>
                  <SliderControl><SliderTrack><SliderThumb aria-label="Độ lớn hiệu ứng chuẩn hóa" /></SliderTrack></SliderControl>
                </Slider>
              </div>
            </div>

            <div className="p-3 rounded-xl border flex flex-wrap justify-between gap-2 font-mono" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <span className="inline-flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" style={{ color: 'var(--coach-text)' }} />
                β (Loại II) = <strong>{(powerMetrics.beta * 100).toFixed(1)}%</strong>
              </span>
              <span style={{ color: 'var(--success-text)' }}>
                Power (1 - β) = <strong>{(powerMetrics.power * 100).toFixed(1)}%</strong>
              </span>
            </div>
          </div>
            )}
          </TabsPanel>

          <TabsPanel keepMounted value="chisq" className="pt-0">
            {mode === 'chisq' && (
          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--text-secondary)' }}>
              <Table className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>Bảng tần số 2×2 (Mặc định: Dữ liệu Kristen Gilbert Tuần 11–12):</span>
            </div>
            <div className="grid grid-cols-2 gap-2 max-w-md">
              <label className="p-2 rounded border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                Ca có mặt · Có biến cố (O₁₁)
                <input type="number" min={0} value={cellA} onChange={(e) => setCellA(Math.max(0, Number(e.target.value) || 0))} className="w-full mt-1 px-2 py-0.5 rounded border font-mono" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }} />
              </label>
              <label className="p-2 rounded border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                Ca có mặt · Bình thường (O₁₂)
                <input type="number" min={0} value={cellB} onChange={(e) => setCellB(Math.max(0, Number(e.target.value) || 0))} className="w-full mt-1 px-2 py-0.5 rounded border font-mono" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }} />
              </label>
              <label className="p-2 rounded border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                Ca vắng mặt · Có biến cố (O₂₁)
                <input type="number" min={0} value={cellC} onChange={(e) => setCellC(Math.max(0, Number(e.target.value) || 0))} className="w-full mt-1 px-2 py-0.5 rounded border font-mono" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }} />
              </label>
              <label className="p-2 rounded border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                Ca vắng mặt · Bình thường (O₂₂)
                <input type="number" min={0} value={cellD} onChange={(e) => setCellD(Math.max(0, Number(e.target.value) || 0))} className="w-full mt-1 px-2 py-0.5 rounded border font-mono" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }} />
              </label>
            </div>
            <div className="p-2.5 rounded-lg border font-mono flex flex-wrap justify-between gap-2" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <span>χ² = <strong>{chiSqResult.chiSquare.toFixed(3)}</strong> (df = {chiSqResult.df})</span>
              <span>p-value = <strong>{chiSqResult.pValue < 0.0001 ? '< 0.0001' : chiSqResult.pValue.toFixed(4)}</strong></span>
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
