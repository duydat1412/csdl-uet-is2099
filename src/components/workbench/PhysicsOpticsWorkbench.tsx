import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Sparkles } from 'lucide-react';
import { Surface } from '@/components/common/Surface';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import { solveOptics } from '../../domain/physics/optics';
import { OpticsInput, PHYSICS_CONSTANTS } from '../../domain/physics/types';
import { RichText } from '../common/RichText';
import { PhysicsNumericInput } from './PhysicsNumericInput';

export interface PhysicsOpticsWorkbenchProps {
  title: string;
  caption?: string;
  input?: OpticsInput;
}

const DEFAULT_SNELL: Extract<OpticsInput, { model: 'snell' }> = {
  model: 'snell',
  n1: 1.5,
  n2: 1,
  incidentRad: (30 * Math.PI) / 180,
};

const DEFAULT_YOUNG: Extract<OpticsInput, { model: 'young' }> = {
  model: 'young',
  wavelengthM: 600e-9,
  distanceM: 2,
  separationM: 0.5e-3,
  order: 1,
};

const DEFAULT_THIN_FILM: Extract<OpticsInput, { model: 'thin-film' }> = {
  model: 'thin-film',
  firstIndex: 1,
  filmIndex: 1.5,
  lastIndex: 1,
  thicknessM: 100e-9,
  vacuumWavelengthM: 600e-9,
};

const DEFAULT_SINGLE_SLIT: Extract<OpticsInput, { model: 'single-slit' }> = {
  model: 'single-slit',
  wavelengthM: 400e-9,
  widthM: 0.2e-3,
  distanceM: 2,
  order: 1,
};

const DEFAULT_PHOTOELECTRIC: Extract<OpticsInput, { model: 'photoelectric' }> = {
  model: 'photoelectric',
  photonJ: 4 * PHYSICS_CONSTANTS.e,
  workFunctionJ: 3 * PHYSICS_CONSTANTS.e,
};

export const PhysicsOpticsWorkbench: React.FC<PhysicsOpticsWorkbenchProps> = ({
  title,
  caption,
  input,
}) => {
  const [localInput, setLocalInput] = useState<OpticsInput>(input ?? DEFAULT_SNELL);
  const inputSig = JSON.stringify(input ?? null);

  useEffect(() => {
    if (input) {
      setLocalInput(input);
    }
  }, [inputSig]); // eslint-disable-line react-hooks/exhaustive-deps

  const solved = useMemo(() => solveOptics(localInput), [localInput]);

  const switchModel = (nextModel: OpticsInput['model']) => {
    if (nextModel === 'snell') {
      setLocalInput(input?.model === 'snell' ? input : DEFAULT_SNELL);
    } else if (nextModel === 'young') {
      setLocalInput(input?.model === 'young' ? input : DEFAULT_YOUNG);
    } else if (nextModel === 'thin-film') {
      setLocalInput(input?.model === 'thin-film' ? input : DEFAULT_THIN_FILM);
    } else if (nextModel === 'single-slit') {
      setLocalInput(input?.model === 'single-slit' ? input : DEFAULT_SINGLE_SLIT);
    } else {
      setLocalInput(input?.model === 'photoelectric' ? input : DEFAULT_PHOTOELECTRIC);
    }
  };

  return (
    <Surface className="p-4 space-y-3.5">
      <Tabs
        value={localInput.model}
        onValueChange={(nextModel) => {
          if (
            nextModel === 'snell' ||
            nextModel === 'young' ||
            nextModel === 'thin-film' ||
            nextModel === 'single-slit' ||
            nextModel === 'photoelectric'
          ) {
            switchModel(nextModel);
          }
        }}
        className="space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 mt-1 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden />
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
            data-testid="physics-optics-tabs-scroll"
            className="w-full sm:w-auto max-w-full min-w-0 overflow-x-auto"
          >
            <TabsList aria-label="Mô hình Quang học" className="w-max">
              {(
                [
                  ['snell', 'Snell'],
                  ['young', 'Khe Young'],
                  ['thin-film', 'Màng mỏng'],
                  ['single-slit', 'Một khe'],
                  ['photoelectric', 'Quang điện'],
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

        {(['snell', 'young', 'thin-film', 'single-slit', 'photoelectric'] as const).map((tabId) => (
          <TabsPanel key={tabId} keepMounted value={tabId} className="pt-0 space-y-3.5">
            {localInput.model === tabId && (
              <>
      {/* Model Inputs */}
      {localInput.model === 'snell' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-3 gap-2">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>n₁</span>
              <PhysicsNumericInput
                value={localInput.n1}
                onCommit={(n1) => setLocalInput({ ...localInput, n1 })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>n₂</span>
              <PhysicsNumericInput
                value={localInput.n2}
                onCommit={(n2) => setLocalInput({ ...localInput, n2 })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Góc tới θ_i (° từ pháp tuyến)</span>
              <PhysicsNumericInput
                value={localInput.incidentRad}
                scale={180 / Math.PI}
                displayDigits={8}
                onCommit={(incidentRad) => setLocalInput({ ...localInput, incidentRad })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>
            Giả định: mọi góc đo từ pháp tuyến mặt phân cách; ngoài góc giới hạn không có tia khúc xạ thực.
          </p>
        </div>
      )}

      {localInput.model === 'young' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>λ (nm)</span>
              <PhysicsNumericInput
                value={localInput.wavelengthM}
                scale={1e9}
                onCommit={(wavelengthM) => setLocalInput({ ...localInput, wavelengthM })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>L (m)</span>
              <PhysicsNumericInput
                value={localInput.distanceM}
                onCommit={(distanceM) => setLocalInput({ ...localInput, distanceM })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>d (mm)</span>
              <PhysicsNumericInput
                value={localInput.separationM}
                scale={1e3}
                onCommit={(separationM) => setLocalInput({ ...localInput, separationM })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Bậc sáng m</span>
              <PhysicsNumericInput
                value={localInput.order}
                onCommit={(order) => setLocalInput({ ...localInput, order })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
          </div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            <RichText content={'Giả định góc nhỏ ($|m\\lambda/d| \\ll 1, d \\ll L$): $i = \\lambda L / d$. Khi $|m\\lambda/d| > 1$, bậc $m$ không tồn tại.'} />
          </div>
        </div>
      )}

      {localInput.model === 'thin-film' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>n₁</span>
              <PhysicsNumericInput
                value={localInput.firstIndex}
                onCommit={(firstIndex) => setLocalInput({ ...localInput, firstIndex })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>n_màng</span>
              <PhysicsNumericInput
                value={localInput.filmIndex}
                onCommit={(filmIndex) => setLocalInput({ ...localInput, filmIndex })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>n₂</span>
              <PhysicsNumericInput
                value={localInput.lastIndex}
                onCommit={(lastIndex) => setLocalInput({ ...localInput, lastIndex })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Bề dày t (nm)</span>
              <PhysicsNumericInput
                value={localInput.thicknessM}
                scale={1e9}
                onCommit={(thicknessM) => setLocalInput({ ...localInput, thicknessM })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>λ₀ (nm)</span>
              <PhysicsNumericInput
                value={localInput.vacuumWavelengthM}
                scale={1e9}
                onCommit={(vacuumWavelengthM) => setLocalInput({ ...localInput, vacuumWavelengthM })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>
            Mô hình tới gần vuông góc (normal incidence), đếm đảo pha từng mặt và chuẩn hóa hiệu pha về [0, 2π).
          </p>
        </div>
      )}

      {localInput.model === 'single-slit' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>λ (nm)</span>
              <PhysicsNumericInput
                value={localInput.wavelengthM}
                scale={1e9}
                onCommit={(wavelengthM) => setLocalInput({ ...localInput, wavelengthM })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Bề rộng khe a (mm)</span>
              <PhysicsNumericInput
                value={localInput.widthM}
                scale={1e3}
                onCommit={(widthM) => setLocalInput({ ...localInput, widthM })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>L (m)</span>
              <PhysicsNumericInput
                value={localInput.distanceM}
                onCommit={(distanceM) => setLocalInput({ ...localInput, distanceM })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Bậc tối m (≥ 1)</span>
              <PhysicsNumericInput
                value={localInput.order}
                onCommit={(order) => setLocalInput({ ...localInput, order })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
          </div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            <RichText content={'Giả định trường xa Fraunhofer ($L \\gg a$): $a\\sin\\theta = m\\lambda$, tọa độ màn $y = L\\tan\\theta$.'} />
          </div>
        </div>
      )}

      {localInput.model === 'photoelectric' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Năng lượng photon (eV)</span>
              <PhysicsNumericInput
                value={localInput.photonJ}
                scale={1 / PHYSICS_CONSTANTS.e}
                onCommit={(photonJ) => setLocalInput({ ...localInput, photonJ })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>Công thoát A (eV)</span>
              <PhysicsNumericInput
                value={localInput.workFunctionJ}
                scale={1 / PHYSICS_CONSTANTS.e}
                onCommit={(workFunctionJ) => setLocalInput({ ...localInput, workFunctionJ })}
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
              />
            </label>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>
            Mô hình quang điện lý tưởng 0 K: phát xạ xảy ra khi E_photon ≥ A.
          </p>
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
          {solved.result.model === 'snell' && (
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Chế độ truyền</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.regime === 'refracted' ? 'Khúc xạ' : 'Phản xạ toàn phần'}
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Góc khúc xạ θ_t</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.refractedRad === null
                    ? 'Không có tia truyền'
                    : `${((solved.result.refractedRad * 180) / Math.PI).toFixed(2)}°`}
                </div>
              </div>
            </div>
          )}

          {solved.result.model === 'young' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Chế độ góc nhìn</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.regime === 'small-angle'
                    ? 'Góc nhỏ (i = λL/d)'
                    : solved.result.regime === 'wide-angle'
                      ? 'Ngoài góc nhỏ (L tan θ)'
                      : solved.result.regime === 'grazing'
                        ? 'Song song màn (90°)'
                        : 'Không tồn tại (|mλ/d| > 1)'}
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Khoảng vân tâm i</div>
                <div className="font-mono font-bold text-sm">
                  {(solved.result.spacingM * 1e3).toFixed(4)} mm
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Vị trí vân sáng y_m</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.brightPositionM === null
                    ? solved.result.regime === 'grazing'
                      ? 'Song song màn'
                      : 'Không tồn tại'
                    : `${(solved.result.brightPositionM * 1e3).toFixed(4)} mm`}
                </div>
              </div>
            </div>
          )}

          {solved.result.model === 'thin-film' && (
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Trạng thái hai tia</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.contrast === 'defined' ? 'Đủ 2 tia phản xạ' : 'Thiếu 1 tia'}
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Số lần đảo pha</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.reflectionReversals === null ? '—' : solved.result.reflectionReversals}
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Hiệu pha (mod 2π)</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.phaseRad === null ? '—' : `${solved.result.phaseRad.toFixed(4)} rad`}
                </div>
              </div>
            </div>
          )}

          {solved.result.model === 'single-slit' && (
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Chế độ nhiễu xạ</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.regime === 'finite'
                    ? 'Hữu hạn trên màn'
                    : solved.result.regime === 'grazing'
                      ? 'Tiếp tuyến 90° (grazing)'
                      : 'Bậc không tồn tại'}
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Vị trí vân tối y_m</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.positionM === null
                    ? 'Không cắt màn'
                    : `${(solved.result.positionM * 1e3).toFixed(6)} mm`}
                </div>
              </div>
            </div>
          )}

          {solved.result.model === 'photoelectric' && (
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Phát xạ electron</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.emits ? 'Có (E ≥ A)' : 'Không (dưới ngưỡng)'}
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>K_max</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.maxKineticJ === null
                    ? '—'
                    : `${(solved.result.maxKineticJ / PHYSICS_CONSTANTS.e).toFixed(3)} eV`}
                </div>
              </div>
              <div className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Thế hãm V_h</div>
                <div className="font-mono font-bold text-sm">
                  {solved.result.stoppingVoltageV === null
                    ? '—'
                    : `${solved.result.stoppingVoltageV.toFixed(3)} V`}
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
