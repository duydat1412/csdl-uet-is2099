import React, { useEffect, useMemo, useState } from 'react';
import { Activity, AlertTriangle } from 'lucide-react';
import { Surface } from '@/components/common/Surface';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import { solveCircuits } from '../../domain/physics/circuits';
import { CircuitsInput } from '../../domain/physics/types';
import { RichText } from '../common/RichText';
import { PhysicsNumericInput } from './PhysicsNumericInput';

export interface PhysicsCircuitsWorkbenchProps {
  title: string;
  caption?: string;
  input?: CircuitsInput;
}

const DEFAULT_TWO_MESH: Extract<CircuitsInput, { model: 'two-mesh' }> = {
  model: 'two-mesh',
  leftOhm: 4,
  rightOhm: 4,
  sharedOhm: 2,
  leftV: 10,
  rightV: 2,
};

const DEFAULT_RC: Extract<CircuitsInput, { model: 'rc' }> = {
  model: 'rc',
  resistanceOhm: 1000,
  capacitanceF: 1e-3,
  sourceV: 10,
  initialV: 0,
  timeS: 1,
};

const DEFAULT_RL: Extract<CircuitsInput, { model: 'rl' }> = {
  model: 'rl',
  resistanceOhm: 10,
  inductanceH: 0.5,
  sourceV: 20,
  initialA: 0,
  timeS: 0.05,
};

const DEFAULT_RLC: Extract<CircuitsInput, { model: 'series-rlc' }> = {
  model: 'series-rlc',
  resistanceOhm: 10,
  inductanceH: 0.1,
  capacitanceF: 0.001,
  frequencyHz: 100 / (2 * Math.PI),
  rmsV: 20,
};

export const PhysicsCircuitsWorkbench: React.FC<PhysicsCircuitsWorkbenchProps> = ({
  title,
  caption,
  input,
}) => {
  const [localInput, setLocalInput] = useState<CircuitsInput>(input ?? DEFAULT_TWO_MESH);
  const inputSig = JSON.stringify(input ?? null);

  useEffect(() => {
    if (input) {
      setLocalInput(input);
    }
  }, [inputSig]); // eslint-disable-line react-hooks/exhaustive-deps

  const solved = useMemo(() => solveCircuits(localInput), [localInput]);

  const switchModel = (nextModel: CircuitsInput['model']) => {
    if (nextModel === 'two-mesh') {
      setLocalInput(input?.model === 'two-mesh' ? input : DEFAULT_TWO_MESH);
    } else if (nextModel === 'rc') {
      setLocalInput(input?.model === 'rc' ? input : DEFAULT_RC);
    } else if (nextModel === 'rl') {
      setLocalInput(input?.model === 'rl' ? input : DEFAULT_RL);
    } else {
      setLocalInput(input?.model === 'series-rlc' ? input : DEFAULT_RLC);
    }
  };

  const transientCurvePoints = useMemo(() => {
    if (localInput.model !== 'rc' && localInput.model !== 'rl') return null;
    if (solved.status !== 'ok') return null;
    const tau = solved.result.model === 'rc' || solved.result.model === 'rl' ? solved.result.tauS : 1;
    const sampleMaxT = Math.max(5 * tau, localInput.timeS * 1.1, tau);
    const pts: Array<{ t: number; y: number }> = [];
    for (let i = 0; i <= 20; i += 1) {
      const t = (sampleMaxT * i) / 20;
      const sample = solveCircuits({ ...localInput, timeS: t });
      if (sample.status === 'ok') {
        if (sample.result.model === 'rc') pts.push({ t, y: sample.result.voltageV });
        if (sample.result.model === 'rl') pts.push({ t, y: sample.result.currentA });
      }
    }
    return { pts, sampleMaxT, tau };
  }, [localInput, solved]);

  return (
    <Surface className="p-4 space-y-3.5 min-w-0">
      <Tabs
        value={localInput.model}
        onValueChange={(nextModel) => {
          if (
            nextModel === 'two-mesh' ||
            nextModel === 'rc' ||
            nextModel === 'rl' ||
            nextModel === 'series-rlc'
          ) {
            switchModel(nextModel);
          }
        }}
        className="space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
          <div className="flex items-start gap-2 min-w-0">
            <Activity className="w-4 h-4 mt-1 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden />
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold break-words">{title}</h2>
              {caption && (
                <p className="text-xs mt-0.5 break-words" style={{ color: 'var(--text-secondary)' }}>
                  {caption}
                </p>
              )}
            </div>
          </div>

          <div
            data-testid="physics-circuits-tabs-scroll"
            className="w-full sm:w-auto max-w-full min-w-0 overflow-x-auto"
          >
            <TabsList aria-label="Mô hình Mạch điện" className="w-max">
              {(
                [
                  ['two-mesh', 'Kirchhoff 2 vòng'],
                  ['rc', 'Quá độ RC'],
                  ['rl', 'Quá độ RL'],
                  ['series-rlc', 'RLC nối tiếp'],
                ] as const
              ).map(([id, label]) => (
                <TabsTab key={id} value={id} className="text-xs px-2.5 py-1 cursor-pointer">
                  {label}
                </TabsTab>
              ))}
              <TabsIndicator />
            </TabsList>
          </div>
        </div>

        {(['two-mesh', 'rc', 'rl', 'series-rlc'] as const).map((tabId) => (
          <TabsPanel key={tabId} keepMounted value={tabId} className="pt-0 space-y-3.5">
            {localInput.model === tabId && (
              <>
      {/* Model Inputs + Diagram */}
      {localInput.model === 'two-mesh' && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>R_trái (Ω)</span>
              <PhysicsNumericInput
                value={localInput.leftOhm}
                onCommit={(leftOhm) => setLocalInput({ ...localInput, leftOhm })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>R_chung (Ω)</span>
              <PhysicsNumericInput
                value={localInput.sharedOhm}
                onCommit={(sharedOhm) => setLocalInput({ ...localInput, sharedOhm })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>R_phải (Ω)</span>
              <PhysicsNumericInput
                value={localInput.rightOhm}
                onCommit={(rightOhm) => setLocalInput({ ...localInput, rightOhm })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>E_trái (V)</span>
              <PhysicsNumericInput
                value={localInput.leftV}
                onCommit={(leftV) => setLocalInput({ ...localInput, leftV })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>E_phải (V)</span>
              <PhysicsNumericInput
                value={localInput.rightV}
                onCommit={(rightV) => setLocalInput({ ...localInput, rightV })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
          </div>

          <svg
            viewBox="0 0 320 130"
            className="w-full h-32 rounded-xl border"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
            aria-label="Sơ đồ mạch hai vòng và cực tính nguồn"
          >
            <rect
              x="35"
              y="22"
              width="250"
              height="86"
              fill="none"
              stroke="var(--text-secondary)"
              strokeWidth="1.5"
            />
            <line x1="160" y1="22" x2="160" y2="108" stroke="var(--text-secondary)" strokeWidth="1.5" />
            <text x="16" y="42" fontSize="11" fill="var(--accent-primary)" fontWeight="bold">
              {localInput.leftV >= 0 ? '+' : '−'}
            </text>
            <text x="16" y="96" fontSize="11" fill="var(--text-muted)" fontWeight="bold">
              {localInput.leftV >= 0 ? '−' : '+'}
            </text>
            <text x="296" y="42" fontSize="11" fill="var(--text-muted)" fontWeight="bold">
              {localInput.rightV >= 0 ? '−' : '+'}
            </text>
            <text x="296" y="96" fontSize="11" fill="var(--accent-primary)" fontWeight="bold">
              {localInput.rightV >= 0 ? '+' : '−'}
            </text>
            <text x="95" y="70" textAnchor="middle" fontSize="11" fill="var(--accent-primary)">
              I₁ ↻
            </text>
            <text x="225" y="70" textAnchor="middle" fontSize="11" fill="var(--accent-primary)">
              I₂ ↻
            </text>
            <text x="160" y="15" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              R_S = {localInput.sharedOhm} Ω · Dòng chung ↓ theo I₁
            </text>
          </svg>
        </div>
      )}

      {localInput.model === 'rc' && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>R (Ω)</span>
            <PhysicsNumericInput
              value={localInput.resistanceOhm}
              onCommit={(resistanceOhm) => setLocalInput({ ...localInput, resistanceOhm })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>C (µF)</span>
            <PhysicsNumericInput
              value={localInput.capacitanceF}
              scale={1e6}
              onCommit={(capacitanceF) => setLocalInput({ ...localInput, capacitanceF })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>V_s (V)</span>
            <PhysicsNumericInput
              value={localInput.sourceV}
              onCommit={(sourceV) => setLocalInput({ ...localInput, sourceV })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>V_0 (V)</span>
            <PhysicsNumericInput
              value={localInput.initialV}
              onCommit={(initialV) => setLocalInput({ ...localInput, initialV })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>t (s)</span>
            <PhysicsNumericInput
              value={localInput.timeS}
              onCommit={(timeS) => setLocalInput({ ...localInput, timeS })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
        </div>
      )}

      {localInput.model === 'rl' && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>R (Ω)</span>
            <PhysicsNumericInput
              value={localInput.resistanceOhm}
              onCommit={(resistanceOhm) => setLocalInput({ ...localInput, resistanceOhm })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>L (H)</span>
            <PhysicsNumericInput
              value={localInput.inductanceH}
              onCommit={(inductanceH) => setLocalInput({ ...localInput, inductanceH })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>V_s (V)</span>
            <PhysicsNumericInput
              value={localInput.sourceV}
              onCommit={(sourceV) => setLocalInput({ ...localInput, sourceV })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>I_0 (A)</span>
            <PhysicsNumericInput
              value={localInput.initialA}
              onCommit={(initialA) => setLocalInput({ ...localInput, initialA })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>t (s)</span>
            <PhysicsNumericInput
              value={localInput.timeS}
              onCommit={(timeS) => setLocalInput({ ...localInput, timeS })}
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
        </div>
      )}

      {localInput.model === 'series-rlc' && (() => {
        const hasLc = localInput.inductanceH > 0 && localInput.capacitanceF > 0;
        const f0Hz = hasLc
          ? 1 / (2 * Math.PI * Math.sqrt(localInput.inductanceH * localInput.capacitanceF))
          : null;
        const isExactResonance =
          f0Hz !== null && Math.abs(localInput.frequencyHz - f0Hz) / f0Hz <= 1e-12;
        return (
          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>R (Ω)</span>
                <PhysicsNumericInput
                  value={localInput.resistanceOhm}
                  onCommit={(resistanceOhm) => setLocalInput({ ...localInput, resistanceOhm })}
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
                />
              </label>
              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>L (H)</span>
                <PhysicsNumericInput
                  value={localInput.inductanceH}
                  onCommit={(inductanceH) => setLocalInput({ ...localInput, inductanceH })}
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
                />
              </label>
              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>C (mF)</span>
                <PhysicsNumericInput
                  value={localInput.capacitanceF}
                  scale={1e3}
                  onCommit={(capacitanceF) => setLocalInput({ ...localInput, capacitanceF })}
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
                />
              </label>
              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>f (Hz)</span>
                <PhysicsNumericInput
                  value={localInput.frequencyHz}
                  displayDigits={12}
                  onCommit={(frequencyHz) => setLocalInput({ ...localInput, frequencyHz })}
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
                />
              </label>
              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>V_rms (V)</span>
                <PhysicsNumericInput
                  value={localInput.rmsV}
                  onCommit={(rmsV) => setLocalInput({ ...localInput, rmsV })}
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
                />
              </label>
            </div>
            <div
              className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <span className="font-mono">
                {isExactResonance && f0Hz !== null
                  ? `Cộng hưởng chính xác: đang tính tại f = f₀ ≈ ${f0Hz.toPrecision(12)} Hz (X_L = X_C).`
                  : `Đang tính tại f = ${Number(localInput.frequencyHz.toPrecision(12))} Hz${
                      f0Hz !== null ? ` (lệch cộng hưởng f₀ ≈ ${f0Hz.toPrecision(10)} Hz)` : ''
                    }.`}
              </span>
              {f0Hz !== null && !isExactResonance && (
                <button
                  type="button"
                  onClick={() => setLocalInput({ ...localInput, frequencyHz: f0Hz })}
                  className="px-2 py-0.5 rounded border font-semibold cursor-pointer"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--accent-primary)' }}
                >
                  Đặt đúng f₀ cộng hưởng
                </button>
              )}
            </div>
          </div>
        );
      })()}

      {transientCurvePoints && transientCurvePoints.pts.length > 0 && (() => {
        const ys = transientCurvePoints.pts.map((p) => p.y);
        const minY = Math.min(...ys, 0);
        const maxY = Math.max(...ys, minY + 1e-9);
        const poly = transientCurvePoints.pts
          .map((p) => {
            const x = 20 + (p.t / transientCurvePoints.sampleMaxT) * 260;
            const y = 85 - ((p.y - minY) / (maxY - minY || 1)) * 65;
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(' ');
        return (
          <svg
            viewBox="0 0 300 100"
            className="w-full h-24 rounded-xl border"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
            aria-label="Đáp ứng quá độ theo t/tau"
          >
            <polyline fill="none" stroke="var(--accent-primary)" strokeWidth="2" points={poly} />
            <text x="20" y="96" fontSize="9" fill="var(--text-muted)">
              0
            </text>
            <text x="280" y="96" textAnchor="end" fontSize="9" fill="var(--text-muted)">
              {(transientCurvePoints.sampleMaxT / transientCurvePoints.tau).toFixed(1)} τ (s)
            </text>
          </svg>
        );
      })()}

      {solved.status === 'invalid' ? (
        <div
          className="p-3 rounded-xl border text-xs flex items-start gap-2"
          style={{
            backgroundColor: 'var(--coach-bg)',
            borderColor: 'var(--coach-border)',
            color: 'var(--coach-text)',
          }}
        >
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
          <div className="space-y-1">
            <div className="font-bold">Biên mô hình ({solved.code})</div>
            <RichText content={solved.message} />
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {solved.result.model === 'two-mesh' && (
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Dòng vòng 1 (I₁)</div>
                <div className="font-mono font-bold text-sm">{solved.result.leftA.toFixed(3)} A</div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Dòng vòng 2 (I₂)</div>
                <div className="font-mono font-bold text-sm">{solved.result.rightA.toFixed(3)} A</div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Nhánh chung</div>
                <div className="font-mono font-bold text-sm">{solved.result.sharedA.toFixed(3)} A</div>
              </div>
            </div>
          )}

          {solved.result.model === 'rc' && (
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Hằng số thời gian τ</div>
                <div className="font-mono font-bold text-sm">{solved.result.tauS.toFixed(4)} s</div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Điện áp tụ v_C(t)</div>
                <div className="font-mono font-bold text-sm">{solved.result.voltageV.toFixed(4)} V</div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Dòng mạch i(t)</div>
                <div className="font-mono font-bold text-sm">{(solved.result.currentA * 1e3).toFixed(3)} mA</div>
              </div>
            </div>
          )}

          {solved.result.model === 'rl' && (
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Hằng số thời gian τ</div>
                <div className="font-mono font-bold text-sm">{solved.result.tauS.toFixed(4)} s</div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Dòng cuộn cảm i(t)</div>
                <div className="font-mono font-bold text-sm">{solved.result.currentA.toFixed(4)} A</div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Áp tự cảm v_L(t)</div>
                <div className="font-mono font-bold text-sm">{solved.result.inductiveV.toFixed(4)} V</div>
              </div>
            </div>
          )}

          {solved.result.model === 'series-rlc' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Tổng trở Z (Ω)</div>
                <div className="font-mono font-bold text-sm">{solved.result.impedanceOhm.toFixed(3)} Ω</div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Dòng hiệu dụng I_rms</div>
                <div className="font-mono font-bold text-sm">{solved.result.rmsA.toFixed(3)} A</div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Độ lệch pha φ (u so với i)</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.voltagePhaseRad.toFixed(3)} rad ({((solved.result.voltagePhaseRad * 180) / Math.PI).toFixed(1)}°)
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Công suất P (RMS)</div>
                <div className="font-mono font-bold text-sm">{solved.result.powerW.toFixed(2)} W</div>
              </div>
            </div>
          )}

          <div
            className="p-3 rounded-xl border space-y-1.5 text-xs min-w-0 overflow-x-auto"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
          >
            {solved.steps.map((st) => (
              <div key={st.label}>
                <div className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  {st.label}
                </div>
                <RichText content={st.markdownLatex} />
              </div>
            ))}
          </div>
        </div>
      )}
              </>
            )}
          </TabsPanel>
        ))}
      </Tabs>
    </Surface>
  );
};
