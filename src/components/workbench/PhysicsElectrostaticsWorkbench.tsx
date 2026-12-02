import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Plus, Trash2, Zap } from 'lucide-react';
import { Surface } from '@/components/common/Surface';
import { Button } from '@/components/ui/liqui/button';
import { Checkbox, CheckboxLabel } from '@/components/ui/liqui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/liqui/select';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import { solveElectrostatics } from '../../domain/physics/electrostatics';
import { ElectrostaticsInput, PointChargeSpec } from '../../domain/physics/types';
import { RichText } from '../common/RichText';
import { PhysicsNumericInput } from './PhysicsNumericInput';

export interface PhysicsElectrostaticsWorkbenchProps {
  title: string;
  caption?: string;
  input?: ElectrostaticsInput;
}

const DEFAULT_POINT_CHARGES: Extract<ElectrostaticsInput, { model: 'point-charges' }> = {
  model: 'point-charges',
  xM: 0,
  yM: 0,
  charges: [
    { xM: -1, yM: 0, chargeC: 1e-9 },
    { xM: 1, yM: 0, chargeC: 1e-9 },
  ],
};

const DEFAULT_GAUSS: Extract<ElectrostaticsInput, { model: 'gauss-sphere' }> = {
  model: 'gauss-sphere',
  radiusM: 1,
  enclosedChargeC: 1e-9,
  sphericalSymmetry: true,
};

const DEFAULT_DIELECTRIC: Extract<ElectrostaticsInput, { model: 'dielectric' }> = {
  model: 'dielectric',
  c0F: 2e-6,
  initialV: 10,
  kappa: 3,
  held: 'charge',
};

function roundUiNumber(val: number, decimals = 4): string {
  if (Math.abs(val) < 1e-12) return '0';
  return Number(val.toFixed(decimals)).toString();
}

export const PhysicsElectrostaticsWorkbench: React.FC<PhysicsElectrostaticsWorkbenchProps> = ({
  title,
  caption,
  input,
}) => {
  const [localInput, setLocalInput] = useState<ElectrostaticsInput>(input ?? DEFAULT_POINT_CHARGES);
  const inputSig = JSON.stringify(input ?? null);

  useEffect(() => {
    if (input) {
      setLocalInput(input);
    }
  }, [inputSig]); // eslint-disable-line react-hooks/exhaustive-deps

  const solved = useMemo(() => solveElectrostatics(localInput), [localInput]);

  const switchModel = (nextModel: ElectrostaticsInput['model']) => {
    if (nextModel === 'point-charges') {
      setLocalInput(input?.model === 'point-charges' ? input : DEFAULT_POINT_CHARGES);
    } else if (nextModel === 'gauss-sphere') {
      setLocalInput(input?.model === 'gauss-sphere' ? input : DEFAULT_GAUSS);
    } else {
      setLocalInput(input?.model === 'dielectric' ? input : DEFAULT_DIELECTRIC);
    }
  };

  const updateCharge = (index: number, patch: Partial<PointChargeSpec>) => {
    if (localInput.model !== 'point-charges') return;
    const next = localInput.charges.map((c, idx) => (idx === index ? { ...c, ...patch } : c));
    setLocalInput({ ...localInput, charges: next });
  };

  const addCharge = () => {
    if (localInput.model !== 'point-charges') return;
    setLocalInput({
      ...localInput,
      charges: [...localInput.charges, { xM: 0, yM: 1, chargeC: 1e-9 }],
    });
  };

  const removeCharge = (index: number) => {
    if (localInput.model !== 'point-charges') return;
    setLocalInput({
      ...localInput,
      charges: localInput.charges.filter((_, idx) => idx !== index),
    });
  };

  return (
    <Surface className="p-4 space-y-3.5">
      <Tabs
        value={localInput.model}
        onValueChange={(nextModel) => {
          if (nextModel === 'point-charges' || nextModel === 'gauss-sphere' || nextModel === 'dielectric') {
            switchModel(nextModel);
          }
        }}
        className="space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-start gap-2">
            <Zap className="w-4 h-4 mt-1 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden />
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
            data-testid="physics-electrostatics-tabs-scroll"
            className="w-full sm:w-auto max-w-full min-w-0 overflow-x-auto"
          >
            <TabsList aria-label="Mô hình Tĩnh điện" className="w-max">
              {(
                [
                  ['point-charges', 'Điện tích điểm'],
                  ['gauss-sphere', 'Gauss cầu'],
                  ['dielectric', 'Tụ điện môi'],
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

        {(['point-charges', 'gauss-sphere', 'dielectric'] as const).map((tabId) => (
          <TabsPanel key={tabId} keepMounted value={tabId} className="pt-0 space-y-3.5">
            {localInput.model === tabId && (
              <>
      {/* Controls */}
      {localInput.model === 'point-charges' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Điểm khảo sát x (m)</span>
              <PhysicsNumericInput
                value={localInput.xM}
                ariaLabel="Điểm khảo sát x (m)"
                onCommit={(xM) => setLocalInput({ ...localInput, xM })}
                className="w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Điểm khảo sát y (m)</span>
              <PhysicsNumericInput
                value={localInput.yM}
                ariaLabel="Điểm khảo sát y (m)"
                onCommit={(yM) => setLocalInput({ ...localInput, yM })}
                className="w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Danh sách điện tích ({localInput.charges.length}/8)
              </span>
              <Button
                type="button"
                variant="glass"
                size="sm"
                disabled={localInput.charges.length >= 8}
                onClick={addCharge}
                className="text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden />
                <span>Thêm điện tích</span>
              </Button>
            </div>

            {localInput.charges.map((ch, idx) => (
              <div
                key={`charge-${idx}`}
                className="grid grid-cols-4 gap-2 items-end p-2 rounded-xl border text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <label className="space-y-0.5">
                  <span style={{ color: 'var(--text-muted)' }}>x (m)</span>
                  <PhysicsNumericInput
                    value={ch.xM}
                    ariaLabel={`Điện tích ${idx + 1} x (m)`}
                    onCommit={(xM) => updateCharge(idx, { xM })}
                    className="w-full px-2 py-1 rounded border font-mono text-xs"
                    style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
                  />
                </label>
                <label className="space-y-0.5">
                  <span style={{ color: 'var(--text-muted)' }}>y (m)</span>
                  <PhysicsNumericInput
                    value={ch.yM}
                    ariaLabel={`Điện tích ${idx + 1} y (m)`}
                    onCommit={(yM) => updateCharge(idx, { yM })}
                    className="w-full px-2 py-1 rounded border font-mono text-xs"
                    style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
                  />
                </label>
                <label className="space-y-0.5">
                  <span style={{ color: 'var(--text-muted)' }}>q (nC)</span>
                  <PhysicsNumericInput
                    value={ch.chargeC}
                    scale={1e9}
                    ariaLabel={`Điện tích ${idx + 1} q (nC)`}
                    onCommit={(chargeC) => updateCharge(idx, { chargeC })}
                    className="w-full px-2 py-1 rounded border font-mono text-xs"
                    style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => removeCharge(idx)}
                  aria-label={`Xóa điện tích ${idx + 1}`}
                  className="p-1.5 rounded-lg border justify-self-end cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <svg
            viewBox="-140 -80 280 160"
            className="w-full h-36 rounded-xl border"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
            aria-label="Sơ đồ điện tích điểm và điểm khảo sát"
          >
            <line x1="-130" y1="0" x2="130" y2="0" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="0" y1="-70" x2="0" y2="70" stroke="var(--border-strong)" strokeWidth="1" />
            {localInput.charges.slice(0, 8).map((c, idx) => {
              const cx = Math.max(-120, Math.min(120, c.xM * 40));
              const cy = Math.max(-65, Math.min(65, -c.yM * 40));
              const positive = c.chargeC >= 0;
              return (
                <g key={`svg-q-${idx}`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill={positive ? 'var(--accent-primary)' : 'var(--warning-text)'}
                    fillOpacity="0.85"
                  />
                  <text x={cx} y={cy + 3} textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="bold">
                    {positive ? '+' : '-'}
                  </text>
                </g>
              );
            })}
            <circle
              cx={Math.max(-120, Math.min(120, localInput.xM * 40))}
              cy={Math.max(-65, Math.min(65, -localInput.yM * 40))}
              r="5"
              fill="none"
              stroke="var(--success-text)"
              strokeWidth="2"
            />
          </svg>
        </div>
      )}

      {localInput.model === 'gauss-sphere' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>Bán kính mặt cầu r (m)</span>
            <PhysicsNumericInput
              value={localInput.radiusM}
              ariaLabel="Bán kính mặt cầu r (m)"
              onCommit={(radiusM) => setLocalInput({ ...localInput, radiusM })}
              className="w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </label>
          <label className="space-y-1">
            <span style={{ color: 'var(--text-muted)' }}>Điện tích bao kín Q (nC)</span>
            <PhysicsNumericInput
              value={localInput.enclosedChargeC}
              scale={1e9}
              ariaLabel="Điện tích bao kín Q (nC)"
              onCommit={(enclosedChargeC) => setLocalInput({ ...localInput, enclosedChargeC })}
              className="w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </label>
          <div className="flex items-center pt-5">
            <CheckboxLabel className="text-xs font-medium cursor-pointer">
              <Checkbox
                checked={localInput.sphericalSymmetry}
                onCheckedChange={(checked) =>
                  setLocalInput({ ...localInput, sphericalSymmetry: Boolean(checked) })
                }
              />
              <span>Có đối xứng cầu</span>
            </CheckboxLabel>
          </div>
        </div>
      )}

      {localInput.model === 'dielectric' && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>C₀ (µF)</span>
              <PhysicsNumericInput
                value={localInput.c0F}
                scale={1e6}
                ariaLabel="C₀ (µF)"
                onCommit={(c0F) => setLocalInput({ ...localInput, c0F })}
                className="w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>V₀ (V)</span>
              <PhysicsNumericInput
                value={localInput.initialV}
                ariaLabel="V₀ (V)"
                onCommit={(initialV) => setLocalInput({ ...localInput, initialV })}
                className="w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Hằng số κ</span>
              <PhysicsNumericInput
                value={localInput.kappa}
                ariaLabel="Hằng số κ"
                onCommit={(kappa) => setLocalInput({ ...localInput, kappa })}
                className="w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
            <div className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Chế độ giữ</span>
              <Select
                value={localInput.held}
                onValueChange={(val) =>
                  setLocalInput({
                    ...localInput,
                    held: val === 'voltage' ? 'voltage' : 'charge',
                  })
                }
              >
                <SelectTrigger aria-label="Chế độ giữ" className="w-full cursor-pointer">
                  <SelectValue>
                    {localInput.held === 'voltage' ? 'Giữ V (nối nguồn)' : 'Giữ Q (ngắt nguồn)'}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="charge">Giữ Q (ngắt nguồn)</SelectItem>
                  <SelectItem value="voltage">Giữ V (nối nguồn)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}

      {/* Result / Invalid Banner */}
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
          {solved.result.model === 'point-charges' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div
                className="p-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>Điện trường E_x (V/m)</div>
                <div className="font-mono font-bold text-sm">
                  {roundUiNumber(solved.result.exVm, 4)} V/m
                </div>
              </div>
              <div
                className="p-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>Điện trường E_y (V/m)</div>
                <div className="font-mono font-bold text-sm">
                  {roundUiNumber(solved.result.eyVm, 4)} V/m
                </div>
              </div>
              <div
                className="p-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>Điện thế V (mốc ∞)</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.potentialV.toFixed(2)} V (chính xác {solved.result.potentialV.toFixed(4)} V)
                </div>
              </div>
            </div>
          )}

          {solved.result.model === 'gauss-sphere' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div
                className="p-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>Thông lượng tổng Φ_E (N·m²/C)</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.fluxNm2PerC.toFixed(2)} N·m²/C
                </div>
              </div>
              <div
                className="p-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>Trường tại điểm r (V/m)</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.radialFieldVm === null
                    ? 'Không xác định từ Gauss thiếu đối xứng'
                    : `${solved.result.radialFieldVm.toFixed(3)} V/m`}
                </div>
              </div>
            </div>
          )}

          {solved.result.model === 'dielectric' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div
                className="p-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>Điện dung C</div>
                <div className="font-mono font-bold text-sm">
                  {(solved.result.capacitanceF * 1e6).toFixed(2)} µF
                </div>
              </div>
              <div
                className="p-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>Điện tích Q</div>
                <div className="font-mono font-bold text-sm">
                  {(solved.result.chargeC * 1e6).toFixed(2)} µC
                </div>
              </div>
              <div
                className="p-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>Hiệu điện thế V</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.voltageV.toFixed(4)} V
                </div>
              </div>
              <div
                className="p-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-muted)' }}>Năng lượng W</div>
                <div className="font-mono font-bold text-sm">
                  {(solved.result.energyJ * 1e3).toFixed(4)} mJ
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
