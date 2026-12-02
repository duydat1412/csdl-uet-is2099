import React, { useEffect, useMemo, useState } from 'react';
import { LayersIcon, LightningBoltIcon, Share1Icon } from '@radix-ui/react-icons';
import { Surface } from '@/components/common/Surface';
import { Button } from '@/components/ui/liqui/button';
import { Slider, SliderControl, SliderThumb, SliderTrack } from '@/components/ui/liqui/slider';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import { makeComplexityInput, runLinear } from '../../domain/dsa/linearComplexityEngine';
import { ComplexityAlgorithm, LinearInput } from '../../domain/dsa/types';
import { DsaPlayback } from './DsaPlayback';

export interface DsaLinearWorkbenchProps {
  title: string;
  caption?: string;
  input?: LinearInput;
}

const DEFAULT_STACK_QUEUE: Extract<LinearInput, { mode: 'stack-queue' }> = {
  mode: 'stack-queue',
  operations: [
    { kind: 'enqueue', value: 3 },
    { kind: 'dequeue' },
    { kind: 'isEmpty', structure: 'queue' },
    { kind: 'enqueue', value: 2 },
    { kind: 'enqueue', value: 1 },
    { kind: 'dequeue' },
  ],
};

const DEFAULT_UNION_FIND: Extract<LinearInput, { mode: 'union-find' }> = {
  mode: 'union-find',
  variant: 'weighted-compressed',
  size: 6,
  pairs: [
    [0, 1],
    [2, 3],
    [0, 2],
    [4, 5],
    [3, 4],
  ],
};

export const DsaLinearWorkbench: React.FC<DsaLinearWorkbenchProps> = ({
  title,
  caption,
  input,
}) => {
  const [localInput, setLocalInput] = useState<LinearInput>(input ?? DEFAULT_STACK_QUEUE);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [complexityScenario, setComplexityScenario] = useState<'best' | 'worst'>('best');

  // Sync controlled preset changes & safely rewind playback index
  const inputSignature = JSON.stringify(input ?? null);
  useEffect(() => {
    if (input) {
      setLocalInput(input);
      setStepIdx(0);
    }
  }, [inputSignature]); // eslint-disable-line react-hooks/exhaustive-deps

  const steps = useMemo(() => runLinear(localInput), [localInput]);
  const safeIdx = Math.min(Math.max(0, stepIdx), Math.max(0, steps.length - 1));
  const current = steps[safeIdx]?.state;

  const switchMode = (nextMode: LinearInput['mode']) => {
    setStepIdx(0);
    if (nextMode === 'stack-queue') {
      setLocalInput(input?.mode === 'stack-queue' ? input : DEFAULT_STACK_QUEUE);
    } else if (nextMode === 'complexity') {
      setLocalInput(
        input?.mode === 'complexity' ? input : makeComplexityInput('merge-2024', 4, 'best'),
      );
    } else {
      setLocalInput(input?.mode === 'union-find' ? input : DEFAULT_UNION_FIND);
    }
  };

  const playbackEl = (
    <DsaPlayback steps={steps} activeIndex={safeIdx} onIndexChange={setStepIdx} />
  );

  return (
    <Surface className="p-4 space-y-3">
      <Tabs
        value={localInput.mode}
        onValueChange={(nextMode) => {
          if (typeof nextMode === 'string') {
            switchMode(nextMode as LinearInput['mode']);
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
            data-testid="dsa-linear-tabs-scroll"
            className="w-full sm:w-auto max-w-full min-w-0 overflow-x-auto"
          >
            <TabsList aria-label="Chế độ Cấu trúc tuyến tính" className="w-max">
              {[
                { id: 'stack-queue' as const, label: 'Stack & Queue', Icon: LayersIcon },
                { id: 'complexity' as const, label: 'Đếm Truy nhập', Icon: LightningBoltIcon },
                { id: 'union-find' as const, label: 'Union-Find', Icon: Share1Icon },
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

        <TabsPanel keepMounted value="stack-queue" className="pt-0 space-y-3">
          {localInput.mode === 'stack-queue' && (
            <>
              {playbackEl}
              {current?.mode === 'stack-queue' && (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setLocalInput(DEFAULT_STACK_QUEUE);
                setStepIdx(0);
              }}
              className="px-2.5 py-1 rounded-md border font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            >
              Preset Queue UET 2024
            </button>
            <button
              type="button"
              onClick={() => {
                setLocalInput({
                  mode: 'stack-queue',
                  operations: [
                    { kind: 'enqueue', value: 7 },
                    { kind: 'enqueue', value: 6 },
                    { kind: 'enqueue', value: 5 },
                    { kind: 'reverseQueue' },
                  ],
                });
                setStepIdx(0);
              }}
              className="px-2.5 py-1 rounded-md border font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            >
              Đảo Queue bằng 1 Stack
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              className="p-3 rounded-xl border space-y-1.5"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="font-bold">Queue (đầu vào trái → đầu ra phải)</div>
              <div className="flex flex-wrap gap-1.5 min-h-[28px] items-center font-mono">
                {current.queue.length === 0 ? (
                  <span style={{ color: 'var(--text-muted)' }}>[ rỗng ]</span>
                ) : (
                  [...current.queue].reverse().map((val, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded border font-bold"
                      style={{
                        backgroundColor:
                          i === current.queue.length - 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                        borderColor:
                          i === current.queue.length - 1
                            ? 'var(--accent-border)'
                            : 'var(--border-subtle)',
                      }}
                    >
                      {val}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div
              className="p-3 rounded-xl border space-y-1.5"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="font-bold">Stack (đáy trái → đỉnh phải)</div>
              <div className="flex flex-wrap gap-1.5 min-h-[28px] items-center font-mono">
                {current.stack.length === 0 ? (
                  <span style={{ color: 'var(--text-muted)' }}>[ rỗng ]</span>
                ) : (
                  current.stack.map((val, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded border font-bold"
                      style={{
                        backgroundColor:
                          i === current.stack.length - 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                        borderColor:
                          i === current.stack.length - 1
                            ? 'var(--accent-border)'
                            : 'var(--border-subtle)',
                      }}
                    >
                      {val}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          <div
            className="px-3 py-2 rounded-lg border font-mono"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
          >
            Giá trị trả về gần nhất:{' '}
            <strong>{current.returned === null ? '—' : String(current.returned)}</strong>
          </div>
        </div>
              )}
            </>
          )}
        </TabsPanel>

        <TabsPanel keepMounted value="complexity" className="pt-0 space-y-4">
          {localInput.mode === 'complexity' && (
            <>
              {playbackEl}
              {current?.mode === 'complexity' && (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'merge-2024', label: 'Merge (2024)' },
                { id: 'sink-2022', label: 'Heap Sink (2022)' },
                { id: 'binary', label: 'Binary Search chuẩn' },
                { id: 'binary-2023', label: 'Binary lỗi (2023)' },
              ] as const
            ).map((alg) => (
              <button
                key={alg.id}
                type="button"
                onClick={() => {
                  setComplexityScenario('best');
                  setLocalInput(
                    makeComplexityInput(
                      alg.id as ComplexityAlgorithm,
                      Math.max(3, localInput.values.length || 4),
                      'best',
                    ),
                  );
                  setStepIdx(0);
                }}
                className="px-2.5 py-1 rounded-md border font-semibold cursor-pointer"
                style={{
                  backgroundColor:
                    localInput.algorithm === alg.id ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color:
                    localInput.algorithm === alg.id ? 'var(--accent-primary)' : 'var(--text-primary)',
                  borderColor:
                    localInput.algorithm === alg.id
                      ? 'var(--accent-border)'
                      : 'var(--border-subtle)',
                }}
              >
                {alg.label}
              </button>
            ))}

            <Button
              type="button"
              variant={complexityScenario === 'best' ? 'accent' : 'glass'}
              size="sm"
              onClick={() => {
                setComplexityScenario('best');
                setLocalInput(
                  makeComplexityInput(
                    localInput.algorithm,
                    Math.max(2, localInput.values.length || 4),
                    'best',
                  ),
                );
                setStepIdx(0);
              }}
              className="text-xs font-semibold cursor-pointer"
            >
              Sinh Best-case
            </Button>

            <Button
              type="button"
              variant={complexityScenario === 'worst' ? 'accent' : 'glass'}
              size="sm"
              onClick={() => {
                setComplexityScenario('worst');
                setLocalInput(
                  makeComplexityInput(
                    localInput.algorithm,
                    Math.max(2, localInput.values.length || 4),
                    'worst',
                  ),
                );
                setStepIdx(0);
              }}
              className="text-xs font-semibold cursor-pointer"
            >
              Sinh Worst-case
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Kích thước N: <strong className="font-mono tabular-nums">{localInput.values.length}</strong>
            </span>
            <Slider
              min={2}
              max={10}
              step={1}
              value={Math.min(10, Math.max(2, localInput.values.length || 4))}
              onValueChange={(val) => {
                if (typeof val === 'number') {
                  setLocalInput(makeComplexityInput(localInput.algorithm, val, complexityScenario));
                  setStepIdx(0);
                }
              }}
              className="flex-1 min-w-[140px] max-w-[240px]"
            >
              <SliderControl>
                <SliderTrack>
                  <SliderThumb aria-label="Kích thước N" />
                </SliderTrack>
              </SliderControl>
            </Slider>
          </div>

          <div className="flex flex-wrap gap-1.5 font-mono">
            {current.values.map((v, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded border font-bold"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
              >
                {v}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono">
            <div className="p-2.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <div style={{ color: 'var(--text-muted)' }}>Truy nhập mảng</div>
              <div className="text-sm font-bold" style={{ color: 'var(--accent-primary)' }}>
                {current.arrayAccesses}
              </div>
            </div>
            <div className="p-2.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <div style={{ color: 'var(--text-muted)' }}>Số lần so sánh</div>
              <div className="text-sm font-bold">{current.comparisons}</div>
            </div>
            <div className="p-2.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
              <div style={{ color: 'var(--text-muted)' }}>Kết quả trả về</div>
              <div className="text-sm font-bold">
                {current.foundIndex === null ? '—' : current.foundIndex}
              </div>
            </div>
          </div>
        </div>
              )}
            </>
          )}
        </TabsPanel>

        <TabsPanel keepMounted value="union-find" className="pt-0 space-y-4">
          {localInput.mode === 'union-find' && (
            <>
              {playbackEl}
              {current?.mode === 'union-find' && (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'quick-find', label: 'Quick-Find' },
                { id: 'quick-union', label: 'Quick-Union' },
                { id: 'weighted-compressed', label: 'Weighted + Path Compression' },
              ] as const
            ).map((variant) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => {
                  setLocalInput({ ...localInput, variant: variant.id });
                  setStepIdx(0);
                }}
                className="px-2.5 py-1 rounded-md border font-semibold cursor-pointer"
                style={{
                  backgroundColor:
                    localInput.variant === variant.id ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color:
                    localInput.variant === variant.id
                      ? 'var(--accent-primary)'
                      : 'var(--text-primary)',
                  borderColor:
                    localInput.variant === variant.id
                      ? 'var(--accent-border)'
                      : 'var(--border-subtle)',
                }}
              >
                {variant.label}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center font-mono border-collapse">
              <thead>
                <tr style={{ color: 'var(--text-muted)' }}>
                  <th className="p-1.5 border" style={{ borderColor: 'var(--border-subtle)' }}>Nút i</th>
                  {current.id.map((_, idx) => (
                    <th key={idx} className="p-1.5 border" style={{ borderColor: 'var(--border-subtle)' }}>
                      {idx}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-1.5 border font-bold" style={{ borderColor: 'var(--border-subtle)' }}>
                    id[i]
                  </td>
                  {current.id.map((parent, idx) => (
                    <td
                      key={idx}
                      className="p-1.5 border font-bold"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: parent === idx ? 'var(--success-text)' : 'var(--text-primary)',
                      }}
                    >
                      {parent}
                    </td>
                  ))}
                </tr>
                {current.sizes && (
                  <tr>
                    <td className="p-1.5 border font-bold" style={{ borderColor: 'var(--border-subtle)' }}>
                      sz[i]
                    </td>
                    {current.sizes.map((sz, idx) => (
                      <td key={idx} className="p-1.5 border" style={{ borderColor: 'var(--border-subtle)' }}>
                        {sz}
                      </td>
                    ))}
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
              )}
            </>
          )}
        </TabsPanel>
      </Tabs>
    </Surface>
  );
};
