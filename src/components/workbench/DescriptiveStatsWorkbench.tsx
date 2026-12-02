import React, { useMemo, useState } from 'react';
import { BarChart3, RefreshCw, ScatterChart, Scale } from 'lucide-react';
import { Surface } from '@/components/common/Surface';
import { Button } from '@/components/ui/liqui/button';
import { Checkbox, CheckboxLabel } from '@/components/ui/liqui/checkbox';
import { Slider, SliderControl, SliderThumb, SliderTrack } from '@/components/ui/liqui/slider';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import {
  computeDescriptiveSummary,
  computeLinearRegression,
  computeSimpsonsParadox,
} from '../../domain/stats/descriptiveEngine';
import { NumericStepChallenge } from '../../domain/types';
import { MathFormula } from '../common/MathFormula';
import { NumericStepChallenger } from './NumericStepChallenger';

export interface DescriptiveStatsWorkbenchProps {
  title?: string;
  caption?: string;
  presetMode?: 'boxplot' | 'regression' | 'simpson';
  challenge?: NumericStepChallenge;
  savedAnswer?: string;
  isCompleted?: boolean;
  onSaveAnswer?: (val: string) => void;
  onSolved?: () => void;
}

const DEFAULT_VALUES = [12, 14, 15, 16, 17, 18, 19, 20, 22];
const DEFAULT_POINTS = [
  { x: 1, y: 2.1 },
  { x: 2, y: 3.8 },
  { x: 3, y: 4.9 },
  { x: 4, y: 5.4 },
  { x: 5, y: 6.8 },
  { x: 6, y: 7.5 },
];

export const DescriptiveStatsWorkbench: React.FC<DescriptiveStatsWorkbenchProps> = ({
  title = 'Khám phá Dữ liệu, Boxplot & Hồi quy Tuyến tính',
  caption,
  presetMode = 'boxplot',
  challenge,
  savedAnswer,
  isCompleted = false,
  onSaveAnswer,
  onSolved,
}) => {
  const [mode, setMode] = useState<'boxplot' | 'regression' | 'simpson'>(presetMode);
  const [outlierEnabled, setOutlierEnabled] = useState<boolean>(true);
  const [outlierVal, setOutlierVal] = useState<number>(48);
  const [rawListText, setRawListText] = useState<string>(DEFAULT_VALUES.join(', '));
  const [leverageY, setLeverageY] = useState<number>(12);
  const [includeLeveragePt, setIncludeLeveragePt] = useState<boolean>(false);
  const [simpsonAggregated, setSimpsonAggregated] = useState<boolean>(true);

  const values = useMemo(() => {
    const base = rawListText
      .split(/[\s,;]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n));
    const list = base.length > 0 ? base : DEFAULT_VALUES;
    return outlierEnabled ? [...list, outlierVal] : list;
  }, [rawListText, outlierEnabled, outlierVal]);

  const summary = useMemo(() => computeDescriptiveSummary(values), [values]);
  const regressionPoints = useMemo(
    () => (includeLeveragePt ? [...DEFAULT_POINTS, { x: 9, y: leverageY }] : DEFAULT_POINTS),
    [includeLeveragePt, leverageY],
  );
  const ols = useMemo(() => computeLinearRegression(regressionPoints), [regressionPoints]);
  const simpson = useMemo(
    () =>
      computeSimpsonsParadox([
        { stratum: 'Ngành Kỹ thuật (Khó nhận)', successA: 18, totalA: 20, successB: 70, totalB: 80 },
        { stratum: 'Ngành Tổng hợp (Tỷ lệ thấp hơn)', successA: 24, totalA: 80, successB: 5, totalB: 20 },
      ]),
    [],
  );

  // SVG Boxplot mapping
  const minDomain = Math.min(summary.min, 0);
  const maxDomain = Math.max(summary.max + 4, 55);
  const scaleX = (v: number) => 40 + ((v - minDomain) / Math.max(1, maxDomain - minDomain)) * 460;

  return (
    <div className="space-y-4">
      <Surface className="p-4 space-y-3">
        <Tabs
          value={mode}
          onValueChange={(nextMode) => {
            if (nextMode === 'boxplot' || nextMode === 'regression' || nextMode === 'simpson') {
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
              data-testid="descriptive-tabs-scroll"
              className="w-full sm:w-auto max-w-full min-w-0 overflow-x-auto"
            >
              <TabsList aria-label="Chế độ Thống kê mô tả" className="w-max">
                {[
                  { id: 'boxplot' as const, label: 'Boxplot & Outliers', Icon: BarChart3 },
                  { id: 'regression' as const, label: 'Hồi quy OLS', Icon: ScatterChart },
                  { id: 'simpson' as const, label: 'Nghịch lý Simpson', Icon: Scale },
                ].map(({ id, label, Icon }) => (
                  <TabsTab key={id} value={id} className="text-xs px-2.5 py-1 cursor-pointer">
                    <Icon className="w-3.5 h-3.5" aria-hidden />
                    <span>{label}</span>
                  </TabsTab>
                ))}
                <TabsIndicator />
              </TabsList>
            </div>
          </div>

          <TabsPanel keepMounted value="boxplot" className="pt-0">
            {mode === 'boxplot' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <label className="flex items-center gap-1.5 flex-1 min-w-[200px]">
                <span className="font-semibold shrink-0" style={{ color: 'var(--text-secondary)' }}>
                  Mẫu dữ liệu:
                </span>
                <input
                  type="text"
                  value={rawListText}
                  onChange={(e) => setRawListText(e.target.value)}
                  className="w-full px-2.5 py-1 rounded border font-mono text-xs"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                />
              </label>

              <CheckboxLabel className="text-xs font-semibold cursor-pointer">
                <Checkbox
                  checked={outlierEnabled}
                  onCheckedChange={(checked) => setOutlierEnabled(Boolean(checked))}
                />
                <span>Thêm ngoại lai ({outlierVal})</span>
              </CheckboxLabel>

              {outlierEnabled && (
                <Slider
                  min={25}
                  max={80}
                  step={1}
                  value={outlierVal}
                  onValueChange={(v) => {
                    if (typeof v === 'number') setOutlierVal(v);
                  }}
                  className="w-32"
                >
                  <SliderControl>
                    <SliderTrack>
                      <SliderThumb aria-label="Kéo giá trị ngoại lai" />
                    </SliderTrack>
                  </SliderControl>
                </Slider>
              )}
            </div>

            <svg viewBox="0 0 540 130" className="w-full h-32 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
              {/* Axis */}
              <line x1={40} y1={105} x2={500} y2={105} stroke="currentColor" strokeOpacity={0.25} />
              {/* Whiskers */}
              <line x1={scaleX(summary.whiskerLow)} y1={52} x2={scaleX(summary.q1)} y2={52} stroke="var(--accent-primary)" strokeWidth={2} />
              <line x1={scaleX(summary.q3)} y1={52} x2={scaleX(summary.whiskerHigh)} y2={52} stroke="var(--accent-primary)" strokeWidth={2} />
              <line x1={scaleX(summary.whiskerLow)} y1={40} x2={scaleX(summary.whiskerLow)} y2={64} stroke="var(--accent-primary)" strokeWidth={2} />
              <line x1={scaleX(summary.whiskerHigh)} y1={40} x2={scaleX(summary.whiskerHigh)} y2={64} stroke="var(--accent-primary)" strokeWidth={2} />
              {/* Box Q1-Q3 */}
              <rect
                x={scaleX(summary.q1)}
                y={30}
                width={Math.max(2, scaleX(summary.q3) - scaleX(summary.q1))}
                height={44}
                rx={4}
                fill="var(--accent-soft)"
                stroke="var(--accent-primary)"
                strokeWidth={2}
              />
              {/* Median */}
              <line x1={scaleX(summary.median)} y1={30} x2={scaleX(summary.median)} y2={74} stroke="var(--success-text)" strokeWidth={3} />
              {/* Mean marker */}
              <polygon
                points={`${scaleX(summary.mean)},22 ${scaleX(summary.mean) - 5},12 ${scaleX(summary.mean) + 5},12`}
                fill="var(--coach-text)"
              />
              {/* Outliers */}
              {summary.outliers.map((o, i) => (
                <circle key={`${o}-${i}`} cx={scaleX(o)} cy={52} r={5} fill="var(--coach-text)" />
              ))}
              {/* Dot strip */}
              {summary.sorted.map((v, idx) => (
                <circle key={`${v}-${idx}`} cx={scaleX(v)} cy={92} r={3} fill="var(--accent-primary)" fillOpacity={0.7} />
              ))}
            </svg>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
              <div className="p-2 rounded-lg border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Mean (x̄)</div>
                <div className="font-bold text-sm" style={{ color: 'var(--coach-text)' }}>{summary.mean.toFixed(2)}</div>
              </div>
              <div className="p-2 rounded-lg border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Median (Me)</div>
                <div className="font-bold text-sm" style={{ color: 'var(--success-text)' }}>{summary.median.toFixed(2)}</div>
              </div>
              <div className="p-2 rounded-lg border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>Q1 / Q3 / IQR</div>
                <div className="font-bold">{summary.q1.toFixed(1)} / {summary.q3.toFixed(1)} / {summary.iqr.toFixed(1)}</div>
              </div>
              <div className="p-2 rounded-lg border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-muted)' }}>SD (s) · Rào trên</div>
                <div className="font-bold">{summary.sampleSd.toFixed(2)} · {summary.upperFence.toFixed(1)}</div>
              </div>
            </div>
          </div>
            )}
          </TabsPanel>

          <TabsPanel keepMounted value="regression" className="pt-0">
            {mode === 'regression' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <CheckboxLabel className="text-xs font-semibold cursor-pointer">
                <Checkbox
                  checked={includeLeveragePt}
                  onCheckedChange={(checked) => setIncludeLeveragePt(Boolean(checked))}
                />
                <span>Thêm điểm đòn bẩy x = 9, y = {leverageY}</span>
              </CheckboxLabel>
              {includeLeveragePt && (
                <Slider
                  min={1}
                  max={14}
                  step={0.5}
                  value={leverageY}
                  onValueChange={(v) => {
                    if (typeof v === 'number') setLeverageY(v);
                  }}
                  className="w-40"
                >
                  <SliderControl>
                    <SliderTrack>
                      <SliderThumb aria-label="Điều chỉnh y của điểm đòn bẩy" />
                    </SliderTrack>
                  </SliderControl>
                </Slider>
              )}
            </div>

            <svg viewBox="0 0 420 190" className="w-full h-44 rounded-xl border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
              {(() => {
                const mapX = (x: number) => 40 + (x / 10) * 350;
                const mapY = (y: number) => 165 - (y / 15) * 140;
                return (
                  <>
                    <line x1={40} y1={165} x2={395} y2={165} stroke="currentColor" strokeOpacity={0.25} />
                    <line x1={40} y1={20} x2={40} y2={165} stroke="currentColor" strokeOpacity={0.25} />
                    <line
                      x1={mapX(0)}
                      y1={mapY(ols.b0)}
                      x2={mapX(9.5)}
                      y2={mapY(ols.b0 + ols.b1 * 9.5)}
                      stroke="var(--accent-primary)"
                      strokeWidth={2.5}
                    />
                    {regressionPoints.map((pt, i) => {
                      const yHat = ols.b0 + ols.b1 * pt.x;
                      return (
                        <g key={i}>
                          <line
                            x1={mapX(pt.x)}
                            y1={mapY(pt.y)}
                            x2={mapX(pt.x)}
                            y2={mapY(yHat)}
                            stroke="var(--coach-text)"
                            strokeDasharray="3,3"
                          />
                          <circle
                            cx={mapX(pt.x)}
                            cy={mapY(pt.y)}
                            r={i === regressionPoints.length - 1 && includeLeveragePt ? 5.5 : 4}
                            fill={i === regressionPoints.length - 1 && includeLeveragePt ? 'var(--coach-text)' : 'var(--accent-primary)'}
                          />
                        </g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>

            <div className="p-2.5 rounded-lg border text-xs flex flex-wrap items-center justify-between gap-2" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <MathFormula tex={`\\hat{y} = ${ols.b0.toFixed(2)} + ${ols.b1.toFixed(2)}x`} />
              <div className="font-mono font-semibold">
                r = {ols.r.toFixed(3)} · R² = {(ols.rSquared * 100).toFixed(1)}%
              </div>
            </div>
          </div>
            )}
          </TabsPanel>

          <TabsPanel keepMounted value="simpson" className="pt-0">
            {mode === 'simpson' && (
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex items-center justify-between">
              <span className="font-semibold">
                Ví dụ UET · Tuần 3: So sánh Nhóm A vs Nhóm B trước &amp; sau khi tách biến nhiễu
              </span>
              <Button
                type="button"
                variant="glass"
                size="sm"
                onClick={() => setSimpsonAggregated((v) => !v)}
                className="text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden />
                <span>{simpsonAggregated ? 'Tách theo Tầng (Strata)' : 'Gộp toàn bộ (Pooled)'}</span>
              </Button>
            </div>

            {simpsonAggregated ? (
              <div className="p-3 rounded-xl border space-y-2" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <div className="font-bold">Khi GỘP CHUNG toàn trường: Nhóm B trông cao hơn hẳn!</div>
                <div>Nhóm A: {simpson.pooledSuccessA}/{simpson.pooledTotalA} ({(simpson.pooledRateA * 100).toFixed(1)}%)</div>
                <div>Nhóm B: {simpson.pooledSuccessB}/{simpson.pooledTotalB} ({(simpson.pooledRateB * 100).toFixed(1)}%)</div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {simpson.strata.map((s) => (
                  <div key={s.stratum} className="p-3 rounded-xl border space-y-1" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                    <div className="font-bold text-xs">{s.stratum}</div>
                    <div>Nhóm A: {s.successA}/{s.totalA} = <strong>{(s.rateA * 100).toFixed(1)}%</strong></div>
                    <div>Nhóm B: {s.successB}/{s.totalB} = <strong>{(s.rateB * 100).toFixed(1)}%</strong></div>
                    <div className="text-xs font-semibold" style={{ color: 'var(--success-text)' }}>
                      → Trong tầng này A &gt; B!
                    </div>
                  </div>
                ))}
              </div>
            )}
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
