import React, { useMemo, useState } from 'react';
import { CheckCircle2, ShieldAlert, Table } from 'lucide-react';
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
      <div
        className="rounded-2xl p-4 border space-y-3"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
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

          <div className="flex flex-wrap gap-1 p-0.5 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
            {(
              [
                { id: 'ci', label: 'Khoảng Tin cậy' },
                { id: 'hypothesis', label: 'Kiểm định Z/t' },
                { id: 'power', label: 'Sai lầm α / β' },
                { id: 'chisq', label: 'Kiểm định χ² 2×2' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className="px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors"
                style={{
                  backgroundColor: mode === tab.id ? 'var(--bg-surface)' : 'transparent',
                  color: mode === tab.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {(mode === 'ci' || mode === 'hypothesis') && (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <label className="p-2 rounded-lg border space-y-0.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold">Trung bình mẫu x̄</span>
                <input type="number" step={0.5} value={sampleMean} onChange={(e) => setSampleMean(Number(e.target.value) || 0)} className="w-full px-2 py-0.5 rounded border font-mono" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }} />
              </label>
              <label className="p-2 rounded-lg border space-y-0.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold">Giả thuyết μ₀</span>
                <input type="number" step={0.5} value={mu0} onChange={(e) => setMu0(Number(e.target.value) || 0)} className="w-full px-2 py-0.5 rounded border font-mono" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }} />
              </label>
              <label className="p-2 rounded-lg border space-y-0.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold">{knownSigma ? 'Độ lệch σ' : 'Độ lệch mẫu s'}</span>
                <input type="number" min={0.1} step={0.5} value={sampleS} onChange={(e) => setSampleS(Math.max(0.1, Number(e.target.value) || 1))} className="w-full px-2 py-0.5 rounded border font-mono" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }} />
              </label>
              <label className="p-2 rounded-lg border space-y-0.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="font-semibold">Cỡ mẫu n</span>
                <input type="number" min={2} max={500} value={sampleN} onChange={(e) => setSampleN(Math.max(2, Number(e.target.value) || 2))} className="w-full px-2 py-0.5 rounded border font-mono" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }} />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1">
                <span className="font-semibold">Độ tin cậy:</span>
                {[0.9, 0.95, 0.99].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setConfLevel(lvl)}
                    className="px-2 py-0.5 rounded border font-mono cursor-pointer"
                    style={{
                      backgroundColor: confLevel === lvl ? 'var(--accent-primary)' : 'var(--bg-subtle)',
                      color: confLevel === lvl ? '#FFFFFF' : 'var(--text-primary)',
                      borderColor: confLevel === lvl ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    }}
                  >
                    {Math.round(lvl * 100)}%
                  </button>
                ))}
              </div>

              {mode === 'hypothesis' && (
                <select
                  value={alternative}
                  onChange={(e) => setAlternative(e.target.value as 'two-sided' | 'greater' | 'less')}
                  className="px-2 py-1 rounded border font-mono"
                  style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                >
                  <option value="two-sided">Hₐ: μ ≠ μ₀ (2 đuôi)</option>
                  <option value="greater">Hₐ: μ &gt; μ₀ (đuôi phải)</option>
                  <option value="less">Hₐ: μ &lt; μ₀ (đuôi trái)</option>
                </select>
              )}

              <label className="inline-flex items-center gap-1.5 font-semibold cursor-pointer">
                <input type="checkbox" checked={knownSigma} onChange={(e) => setKnownSigma(e.target.checked)} />
                <span>Biết trước σ (dùng Z)</span>
              </label>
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

        {mode === 'power' && (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label className="p-2.5 rounded-lg border space-y-1" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div className="flex justify-between font-semibold">
                  <span>Mức ý nghĩa α (Sai lầm Loại I)</span>
                  <span className="font-mono">{alpha.toFixed(2)}</span>
                </div>
                <input type="range" min={0.01} max={0.15} step={0.01} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full" />
              </label>

              <label className="p-2.5 rounded-lg border space-y-1" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div className="flex justify-between font-semibold">
                  <span>Độ lớn hiệu ứng chuẩn hóa (Δ/SE)</span>
                  <span className="font-mono">{effectD.toFixed(1)}</span>
                </div>
                <input type="range" min={0.5} max={4.5} step={0.1} value={effectD} onChange={(e) => setEffectD(Number(e.target.value))} className="w-full" />
              </label>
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
      </div>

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
