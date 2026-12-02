import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Magnet } from 'lucide-react';
import { Surface } from '@/components/common/Surface';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import { solveElectromagnetism } from '../../domain/physics/electromagnetism';
import { ElectromagnetismInput, PHYSICS_CONSTANTS } from '../../domain/physics/types';
import { RichText } from '../common/RichText';
import { PhysicsNumericInput } from './PhysicsNumericInput';

export interface PhysicsElectromagnetismWorkbenchProps {
  title: string;
  caption?: string;
  input?: ElectromagnetismInput;
}

const DEFAULT_LORENTZ: Extract<ElectromagnetismInput, { model: 'lorentz' }> = {
  model: 'lorentz',
  chargeC: -2e-6,
  massKg: 1e-3,
  vxMs: 3,
  bzT: 0.5,
};

const DEFAULT_WIRE: Extract<ElectromagnetismInput, { model: 'long-wire' }> = {
  model: 'long-wire',
  currentA: 5,
  radiusM: 0.1,
};

const DEFAULT_FARADAY: Extract<ElectromagnetismInput, { model: 'faraday' }> = {
  model: 'faraday',
  turns: 10,
  initialFluxWb: 0.02,
  finalFluxWb: 0.05,
  durationS: 0.1,
};

const DEFAULT_WAVE: Extract<ElectromagnetismInput, { model: 'plane-wave' }> = {
  model: 'plane-wave',
  peakEVm: 300,
};

export const PhysicsElectromagnetismWorkbench: React.FC<
  PhysicsElectromagnetismWorkbenchProps
> = ({ title, caption, input }) => {
  const [localInput, setLocalInput] = useState<ElectromagnetismInput>(input ?? DEFAULT_LORENTZ);
  const inputSig = JSON.stringify(input ?? null);

  useEffect(() => {
    if (input) {
      setLocalInput(input);
    }
  }, [inputSig]); // eslint-disable-line react-hooks/exhaustive-deps

  const solved = useMemo(() => solveElectromagnetism(localInput), [localInput]);

  const switchModel = (nextModel: ElectromagnetismInput['model']) => {
    if (nextModel === 'lorentz') {
      setLocalInput(input?.model === 'lorentz' ? input : DEFAULT_LORENTZ);
    } else if (nextModel === 'long-wire') {
      setLocalInput(input?.model === 'long-wire' ? input : DEFAULT_WIRE);
    } else if (nextModel === 'faraday') {
      setLocalInput(input?.model === 'faraday' ? input : DEFAULT_FARADAY);
    } else {
      setLocalInput(input?.model === 'plane-wave' ? input : DEFAULT_WAVE);
    }
  };

  return (
    <Surface className="p-4 space-y-3.5">
      <Tabs
        value={localInput.model}
        onValueChange={(nextModel) => {
          if (
            nextModel === 'lorentz' ||
            nextModel === 'long-wire' ||
            nextModel === 'faraday' ||
            nextModel === 'plane-wave'
          ) {
            switchModel(nextModel);
          }
        }}
        className="space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-start gap-2">
            <Magnet className="w-4 h-4 mt-1 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden />
            <div>
              <h2 className="text-sm sm:text-base font-bold">{title}</h2>
              {caption && (
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  {caption}
                </p>
              )}
            </div>
          </div>

          <div
            data-testid="physics-em-tabs-scroll"
            className="w-full sm:w-auto max-w-full min-w-0 overflow-x-auto"
          >
            <TabsList aria-label="Mô hình Điện từ" className="w-max">
              {(
                [
                  ['lorentz', 'Lực Lorentz'],
                  ['long-wire', 'Dây thẳng dài'],
                  ['faraday', 'Faraday–Lenz'],
                  ['plane-wave', 'Sóng phẳng EM'],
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

        {(['lorentz', 'long-wire', 'faraday', 'plane-wave'] as const).map((tabId) => (
          <TabsPanel key={tabId} keepMounted value={tabId} className="pt-0 space-y-3.5">
            {localInput.model === tabId && (
              <>

      {localInput.model === 'lorentz' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Điện tích q (µC)</span>
              <PhysicsNumericInput
                value={localInput.chargeC}
                scale={1e6}
                ariaLabel="Điện tích q (µC)"
                onCommit={(chargeC) => setLocalInput({ ...localInput, chargeC })}
                className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Khối lượng m (g)</span>
              <PhysicsNumericInput
                value={localInput.massKg}
                scale={1e3}
                ariaLabel="Khối lượng m (g)"
                onCommit={(massKg) => setLocalInput({ ...localInput, massKg })}
                className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>v_x (m/s)</span>
              <PhysicsNumericInput
                value={localInput.vxMs}
                ariaLabel="v_x (m/s)"
                onCommit={(vxMs) => setLocalInput({ ...localInput, vxMs })}
                className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>B_z (T)</span>
              <PhysicsNumericInput
                value={localInput.bzT}
                ariaLabel="B_z (T)"
                onCommit={(bzT) => setLocalInput({ ...localInput, bzT })}
                className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>
            Quy ước hệ trục Oxyz: vận tốc theo trục +x, từ trường dọc +z hoặc −z; F_y = −q · v_x · B_z dọc trục +y.
          </p>
        </div>
      )}

      {localInput.model === 'long-wire' && (
        <div className="grid grid-cols-2 gap-2 text-xs">
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>Cường độ dòng I (A)</span>
            <PhysicsNumericInput
              value={localInput.currentA}
              ariaLabel="Cường độ dòng I (A)"
              onCommit={(currentA) => setLocalInput({ ...localInput, currentA })}
              className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>Khoảng cách r (m)</span>
            <PhysicsNumericInput
              value={localInput.radiusM}
              ariaLabel="Khoảng cách r (m)"
              onCommit={(radiusM) => setLocalInput({ ...localInput, radiusM })}
              className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
        </div>
      )}

      {localInput.model === 'faraday' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Số vòng N</span>
              <PhysicsNumericInput
                value={localInput.turns}
                ariaLabel="Số vòng N"
                onCommit={(turns) => setLocalInput({ ...localInput, turns })}
                className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Φ₁ (Wb)</span>
              <PhysicsNumericInput
                value={localInput.initialFluxWb}
                ariaLabel="Φ₁ (Wb)"
                onCommit={(initialFluxWb) => setLocalInput({ ...localInput, initialFluxWb })}
                className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Φ₂ (Wb)</span>
              <PhysicsNumericInput
                value={localInput.finalFluxWb}
                ariaLabel="Φ₂ (Wb)"
                onCommit={(finalFluxWb) => setLocalInput({ ...localInput, finalFluxWb })}
                className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Δt (s)</span>
              <PhysicsNumericInput
                value={localInput.durationS}
                ariaLabel="Δt (s)"
                onCommit={(durationS) => setLocalInput({ ...localInput, durationS })}
                className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>
            Quy ước pháp tuyến dương thống nhất qua 1 vòng: ℰ = −N(Φ₂ − Φ₁)/Δt.
          </p>
        </div>
      )}

      {localInput.model === 'plane-wave' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>Biên độ E₀ (V/m)</span>
            <PhysicsNumericInput
              value={localInput.peakEVm}
              ariaLabel="Biên độ E₀ (V/m)"
              onCommit={(peakEVm) => setLocalInput({ ...localInput, peakEVm })}
              className="w-full px-2 py-1.5 rounded-lg border font-mono text-xs"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            />
          </label>
          <div
            className="p-2.5 rounded-xl border flex items-center"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
          >
            c = {PHYSICS_CONSTANTS.c.toLocaleString('en-US')} m/s · E₀ / B₀ = c
          </div>
        </div>
      )}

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
          {solved.result.model === 'lorentz' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Lực Lorentz F_y</div>
                <div className="font-mono font-bold text-sm">
                  {(solved.result.forceYN * 1e6).toFixed(3)} µN ({solved.result.forceYN.toExponential(2)} N)
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Dạng quỹ đạo</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.trajectory === 'curved'
                    ? 'Tròn (curved)'
                    : solved.result.trajectory === 'straight'
                      ? 'Thẳng đều (straight)'
                      : 'Đứng yên (stationary)'}
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Bán kính R (m)</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.radiusM === null ? 'Không có (∞)' : `${solved.result.radiusM.toExponential(3)} m`}
                </div>
              </div>
            </div>
          )}

          {solved.result.model === 'long-wire' && (
            <div className="p-2.5 rounded-xl border text-xs" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
              <div style={{ color: 'var(--text-muted)' }}>Cảm ứng từ phương vị B_φ</div>
              <div className="font-mono font-bold text-sm">
                {(solved.result.azimuthalFieldT * 1e6).toFixed(3)} µT ({solved.result.azimuthalFieldT.toExponential(3)} T)
              </div>
            </div>
          )}

          {solved.result.model === 'faraday' && (
            <div className="p-2.5 rounded-xl border text-xs" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
              <div style={{ color: 'var(--text-muted)' }}>Suất điện động cảm ứng ℰ (V)</div>
              <div className="font-mono font-bold text-sm">{solved.result.emfV.toFixed(2)} V</div>
            </div>
          )}

          {solved.result.model === 'plane-wave' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Biên độ cảm ứng từ B₀</div>
                <div className="font-mono font-bold text-sm">{solved.result.peakBT.toExponential(3)} T</div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Cường độ trung bình I</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.averageIntensityWm2.toExponential(3)} W/m²
                </div>
              </div>
            </div>
          )}

          <div
            className="p-3 rounded-xl border space-y-1.5 text-xs"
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
