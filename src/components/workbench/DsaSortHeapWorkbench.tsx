import React, { useEffect, useMemo, useState } from 'react';
import { Surface } from '@/components/common/Surface';
import { Button } from '@/components/ui/liqui/button';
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
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@/components/ui/liqui/tabs';
import {
  DsaRun,
  SortHeapInput,
  SortHeapState,
  SortItem,
} from '../../domain/dsa/types';
import {
  findScoreByCounting,
  isValidMaxHeap,
  runSortHeap,
} from '../../domain/dsa/sortingHeapEngine';
import { DsaPlayback } from './DsaPlayback';

export interface DsaSortHeapWorkbenchProps {
  title: string;
  caption?: string;
  input?: SortHeapInput;
}

const DEFAULT_ENTRIES: readonly SortItem[] = [
  { id: 'N1-Bình', primary: 1, secondary: '101' },
  { id: 'N2-An', primary: 2, secondary: '102' },
  { id: 'N2-Chi', primary: 2, secondary: '103' },
  { id: 'N1-Dũng', primary: 1, secondary: '104' },
];

const DEFAULT_HEAP_KEYS: readonly number[] = [9, 8, 7, 2, 4, 3];

type ActiveTab = 'sort' | 'heap';

function parseEntriesText(raw: string): { entries: SortItem[]; error: string | null } {
  const parts = raw
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 0) {
    return { entries: [], error: 'Cần ít nhất 1 phần tử theo dạng id:khóa[:phụ] hoặc số.' };
  }
  const items: SortItem[] = [];
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (part.includes(':')) {
      const [idRaw, keyRaw, secRaw] = part.split(':').map((p) => p.trim());
      const num = Number(keyRaw);
      if (!idRaw || Number.isNaN(num)) {
        return {
          entries: [],
          error: `Mục "${part}" không hợp lệ. Dùng id:số (ví dụ A:2:101).`,
        };
      }
      items.push({ id: idRaw, primary: num, secondary: secRaw ?? String(i + 1) });
    } else {
      const num = Number(part);
      if (Number.isNaN(num)) {
        return { entries: [], error: `Giá trị "${part}" không phải số hợp lệ.` };
      }
      items.push({ id: `K${i + 1}`, primary: num, secondary: `#${i + 1}` });
    }
  }
  return { entries: items, error: null };
}

function parseHeapKeysText(raw: string): { keys: (number | string)[]; error: string | null } {
  const tokens = raw
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (tokens.length === 0) {
    return { keys: [], error: null };
  }
  const allNumbers = tokens.every((t) => /^-?\d+(\.\d+)?$/.test(t));
  if (allNumbers) {
    return { keys: tokens.map(Number), error: null };
  }
  const anyNumber = tokens.some((t) => /^-?\d+(\.\d+)?$/.test(t));
  if (anyNumber) {
    return {
      keys: [],
      error: 'Heap cần khóa đồng nhất (toàn số hoặc toàn chuỗi ký tự).',
    };
  }
  return { keys: tokens, error: null };
}

function serializeEntries(entries: readonly SortItem[]): string {
  return entries.map((e) => `${e.id}:${e.primary}:${e.secondary}`).join(', ');
}

export const DsaSortHeapWorkbench: React.FC<DsaSortHeapWorkbenchProps> = ({
  title,
  caption,
  input,
}) => {
  const initialTab: ActiveTab = input?.mode === 'heap' ? 'heap' : 'sort';
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialTab);

  // Sort / Select controls
  const [sortMode, setSortMode] = useState<'sort' | 'select'>(
    input?.mode === 'select' ? 'select' : 'sort',
  );
  const [algorithm, setAlgorithm] = useState<'insertion' | 'merge' | 'quick'>(
    input?.mode === 'sort' ? input.algorithm : 'insertion',
  );
  const [entriesText, setEntriesText] = useState<string>(() =>
    serializeEntries(
      input && input.mode !== 'heap' ? input.entries : DEFAULT_ENTRIES,
    ),
  );
  const [rank, setRank] = useState<number>(input?.mode === 'select' ? input.rank : 2);
  const [seed, setSeed] = useState<number>(
    input && input.mode !== 'heap' ? input.seed : 17,
  );

  // Heap controls
  const [heapAction, setHeapAction] = useState<'insert' | 'delMax' | 'heapify'>(
    input?.mode === 'heap' ? input.action : 'insert',
  );
  const [heapKeysText, setHeapKeysText] = useState<string>(() =>
    (input?.mode === 'heap' ? input.keys : DEFAULT_HEAP_KEYS).join(' '),
  );
  const [heapInsertKey, setHeapInsertKey] = useState<string>(() =>
    input?.mode === 'heap' && input.key !== undefined ? String(input.key) : '10',
  );

  const parsedEntries = useMemo(() => parseEntriesText(entriesText), [entriesText]);
  const parsedHeap = useMemo(() => parseHeapKeysText(heapKeysText), [heapKeysText]);

  const heapValidationError = useMemo(() => {
    if (parsedHeap.error) return parsedHeap.error;
    if (
      (heapAction === 'insert' || heapAction === 'delMax') &&
      !isValidMaxHeap(parsedHeap.keys)
    ) {
      return 'Mảng đầu vào chưa phải Max-Heap hợp lệ — hãy chạy "Heapify" để dựng Max-Heap chuẩn trước.';
    }
    if (heapAction === 'insert') {
      const trimmed = heapInsertKey.trim();
      if (!trimmed) return 'Nhập khóa cần chèn vào heap.';
      const isNumKey = /^-?\d+(\.\d+)?$/.test(trimmed);
      if (parsedHeap.keys.length > 0) {
        const expectsNum = typeof parsedHeap.keys[0] === 'number';
        if (expectsNum && !isNumKey) return 'Khóa chèn phải là số khớp với heap hiện tại.';
        if (!expectsNum && isNumKey) return 'Khóa chèn phải là ký tự khớp với heap hiện tại.';
      }
    }
    return null;
  }, [parsedHeap, heapAction, heapInsertKey]);

  const effectiveInput: SortHeapInput | null = useMemo(() => {
    if (activeTab === 'sort') {
      if (parsedEntries.error) return null;
      if (sortMode === 'select') {
        if (!Number.isInteger(rank) || rank < 1 || rank > parsedEntries.entries.length) {
          return null;
        }
        return { mode: 'select', entries: parsedEntries.entries, rank, seed };
      }
      return { mode: 'sort', algorithm, entries: parsedEntries.entries, seed };
    }

    if (heapValidationError) return null;
    const isNumericHeap =
      parsedHeap.keys.length > 0
        ? typeof parsedHeap.keys[0] === 'number'
        : /^-?\d+(\.\d+)?$/.test(heapInsertKey.trim());
    const coercedInsertKey =
      heapAction === 'insert'
        ? isNumericHeap
          ? Number(heapInsertKey.trim())
          : heapInsertKey.trim()
        : undefined;
    return {
      mode: 'heap',
      action: heapAction,
      keys: parsedHeap.keys,
      key: coercedInsertKey,
    };
  }, [
    activeTab,
    parsedEntries,
    sortMode,
    rank,
    seed,
    algorithm,
    heapValidationError,
    parsedHeap.keys,
    heapAction,
    heapInsertKey,
  ]);

  const sortValidationError = useMemo(() => {
    if (parsedEntries.error) return parsedEntries.error;
    if (sortMode === 'select' && (!Number.isInteger(rank) || rank < 1 || rank > parsedEntries.entries.length)) {
      return `Hạng k phải là số nguyên từ 1 đến ${parsedEntries.entries.length}.`;
    }
    return null;
  }, [parsedEntries, sortMode, rank]);

  const run: DsaRun<SortHeapState> = useMemo(() => {
    if (!effectiveInput) return [];
    return runSortHeap(effectiveInput);
  }, [effectiveInput]);

  const [activeIndex, setActiveIndex] = useState(0);
  const resetKey = `${activeTab}|${JSON.stringify(effectiveInput)}`;
  useEffect(() => {
    setActiveIndex(0);
  }, [resetKey]);

  const snapshot = run[Math.min(activeIndex, Math.max(0, run.length - 1))];

  const countingPreview = useMemo(() => {
    if (activeTab !== 'sort' || sortMode !== 'select' || parsedEntries.error) return null;
    const scores = parsedEntries.entries.map((e) => e.primary);
    const val = findScoreByCounting(scores, rank);
    return val;
  }, [activeTab, sortMode, parsedEntries, rank]);

  const activeError = activeTab === 'sort' ? sortValidationError : heapValidationError;

  return (
    <Surface className="p-4 sm:p-5 space-y-4">
      <div className="space-y-1">
        <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
          {title}
        </h3>
        {caption && (
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            {caption}
          </p>
        )}
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(nextTab) => {
          if (nextTab === 'sort' || nextTab === 'heap') {
            setActiveTab(nextTab);
          }
        }}
        className="space-y-4"
      >
        <div
          data-testid="dsa-sort-tabs-scroll"
          className="max-w-full min-w-0 overflow-x-auto"
        >
          <TabsList aria-label="Chế độ Sắp xếp và Heap" className="w-max min-w-full sm:min-w-0 max-w-md">
            <TabsTab value="sort" className="text-xs cursor-pointer">
              Sắp xếp &amp; Tính ổn định
            </TabsTab>
            <TabsTab value="heap" className="text-xs cursor-pointer">
              Binary Max-Heap
            </TabsTab>
            <TabsIndicator />
          </TabsList>
        </div>

        {(['sort', 'heap'] as const).map((tabId) => (
          <TabsPanel key={tabId} keepMounted value={tabId} className="pt-0 space-y-4">
            {activeTab === tabId && (
              <>

      {activeTab === 'sort' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1 block">
            <span className="font-semibold block" style={{ color: 'var(--text-secondary)' }}>
              Bài toán
            </span>
            <Select
              value={sortMode}
              onValueChange={(val) => {
                if (val === 'sort' || val === 'select') setSortMode(val);
              }}
            >
              <SelectTrigger aria-label="Bài toán" className="w-full cursor-pointer">
                <SelectValue>
                  {sortMode === 'sort'
                    ? 'Sắp xếp tăng dần (Insertion / Merge / Quick)'
                    : 'Tìm hạng k giảm dần (Quickselect / Counting 0–30)'}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sort">Sắp xếp tăng dần (Insertion / Merge / Quick)</SelectItem>
                <SelectItem value="select">Tìm hạng k giảm dần (Quickselect / Counting 0–30)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {sortMode === 'sort' ? (
            <div className="space-y-1 block">
              <span className="font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                Thuật toán
              </span>
              <Select
                value={algorithm}
                onValueChange={(val) => {
                  if (val === 'insertion' || val === 'merge' || val === 'quick') {
                    setAlgorithm(val);
                  }
                }}
              >
                <SelectTrigger aria-label="Thuật toán" className="w-full cursor-pointer">
                  <SelectValue>
                    {algorithm === 'insertion'
                      ? 'Insertion Sort (Ổn định)'
                      : algorithm === 'merge'
                        ? 'Mergesort (Ổn định)'
                        : 'Quicksort Hoare (Không ổn định)'}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="insertion">Insertion Sort (Ổn định)</SelectItem>
                  <SelectItem value="merge">Mergesort (Ổn định)</SelectItem>
                  <SelectItem value="quick">Quicksort Hoare (Không ổn định)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          ) : (
            <div className="space-y-1 block">
              <span className="font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                Hạng k cần tìm (1 = lớn nhất)
              </span>
              <NumberField
                value={rank}
                min={1}
                step={1}
                onValueChange={(val) => {
                  if (typeof val === 'number' && Number.isFinite(val)) {
                    setRank(Math.max(1, Math.round(val)));
                  }
                }}
              >
                <NumberFieldGroup className="w-full">
                  <NumberFieldDecrement aria-label="Giảm hạng k" />
                  <NumberFieldInput aria-label="Hạng k cần tìm (1 = lớn nhất)" />
                  <NumberFieldIncrement aria-label="Tăng hạng k" />
                </NumberFieldGroup>
              </NumberField>
            </div>
          )}

          <label className="space-y-1 block sm:col-span-2">
            <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Danh sách bản ghi (id:khóa_chính:nhãn_phụ, cách nhau bằng dấu phẩy)
            </span>
            <input
              type="text"
              value={entriesText}
              onChange={(e) => setEntriesText(e.target.value)}
              className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </label>

          {(sortMode === 'select' || algorithm === 'quick') && (
            <div className="space-y-1 block">
              <span className="font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                Seed ngẫu nhiên
              </span>
              <NumberField
                value={seed}
                step={1}
                onValueChange={(val) => {
                  if (typeof val === 'number' && Number.isFinite(val)) {
                    setSeed(Math.round(val));
                  }
                }}
              >
                <NumberFieldGroup className="w-full">
                  <NumberFieldDecrement aria-label="Giảm seed" />
                  <NumberFieldInput aria-label="Seed ngẫu nhiên" />
                  <NumberFieldIncrement aria-label="Tăng seed" />
                </NumberFieldGroup>
              </NumberField>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="space-y-1 block">
            <span className="font-semibold block" style={{ color: 'var(--text-secondary)' }}>
              Thao tác Heap
            </span>
            <Select
              value={heapAction}
              onValueChange={(val) => {
                if (val === 'insert' || val === 'delMax' || val === 'heapify') {
                  setHeapAction(val);
                }
              }}
            >
              <SelectTrigger aria-label="Thao tác Heap" className="w-full cursor-pointer">
                <SelectValue>
                  {heapAction === 'insert'
                    ? 'Chèn khóa (Insert + Swim)'
                    : heapAction === 'delMax'
                      ? 'Xóa cực đại (DelMax + Sink)'
                      : 'Dựng Heap từ dưới lên (Heapify)'}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="insert">Chèn khóa (Insert + Swim)</SelectItem>
                <SelectItem value="delMax">Xóa cực đại (DelMax + Sink)</SelectItem>
                <SelectItem value="heapify">Dựng Heap từ dưới lên (Heapify)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <label className="space-y-1 block">
            <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Mảng đầu vào (chỉ số 1..N)
            </span>
            <input
              type="text"
              value={heapKeysText}
              onChange={(e) => setHeapKeysText(e.target.value)}
              className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </label>

          {heapAction === 'insert' && (
            <label className="space-y-1 block">
              <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Khóa chèn mới
              </span>
              <input
                type="text"
                value={heapInsertKey}
                onChange={(e) => setHeapInsertKey(e.target.value)}
                className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
          )}
        </div>
      )}

      {activeError ? (
        <div
          role="alert"
          className="rounded-xl border px-3 py-2 text-xs font-medium flex flex-wrap items-center justify-between gap-2"
          style={{
            backgroundColor: 'var(--coach-bg)',
            borderColor: 'var(--coach-border)',
            color: 'var(--coach-text)',
          }}
        >
          <span>{activeError}</span>
          {activeTab === 'heap' && heapAction !== 'heapify' && !parsedHeap.error && (
            <Button
              type="button"
              variant="accent"
              size="sm"
              onClick={() => setHeapAction('heapify')}
              className="text-xs font-bold cursor-pointer"
            >
              Chạy Heapify ngay
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <DsaPlayback
            steps={run}
            activeIndex={activeIndex}
            onIndexChange={setActiveIndex}
          />
          {snapshot && snapshot.state.mode === 'heap' && (
            <div className="space-y-3">
              <div>
                <div
                  className="text-xs font-bold mb-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Mảng heap (chỉ số từ 1)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {snapshot.state.heap.map((val, idx) => (
                    <div
                      key={idx}
                      className="min-w-[44px] rounded-lg border px-2 py-1 text-center font-mono text-xs"
                      style={{
                        backgroundColor: idx === 0 ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: idx === 0 ? 'var(--text-muted)' : 'var(--text-primary)',
                      }}
                    >
                      <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        [{idx}]
                      </div>
                      <div className="font-bold">{val === null ? '—' : String(val)}</div>
                    </div>
                  ))}
                </div>
              </div>

              {snapshot.state.heap.length - 1 > 0 && (
                <div className="overflow-x-auto">
                  <svg
                    role="img"
                    aria-label="Cây Binary Max-Heap"
                    viewBox="0 0 360 150"
                    className="w-full max-w-[420px] h-36 mx-auto"
                  >
                    {snapshot.state.heap.slice(1).map((val, zeroIdx) => {
                      const i = zeroIdx + 1;
                      const depth = Math.floor(Math.log2(i));
                      const posInLevel = i - Math.pow(2, depth);
                      const countInLevel = Math.pow(2, depth);
                      const x = ((posInLevel + 0.5) / countInLevel) * 340 + 10;
                      const y = 24 + depth * 42;
                      const parentIdx = Math.floor(i / 2);
                      const pDepth = parentIdx >= 1 ? Math.floor(Math.log2(parentIdx)) : 0;
                      const pPos = parentIdx - Math.pow(2, pDepth);
                      const pCount = Math.pow(2, pDepth);
                      const px = ((pPos + 0.5) / pCount) * 340 + 10;
                      const py = 24 + pDepth * 42;

                      return (
                        <g key={i}>
                          {parentIdx >= 1 && (
                            <line
                              x1={px}
                              y1={py}
                              x2={x}
                              y2={y}
                              stroke="var(--border-strong)"
                              strokeWidth="1.5"
                            />
                          )}
                          <circle
                            cx={x}
                            cy={y}
                            r={14}
                            fill="var(--bg-elevated)"
                            stroke="var(--accent-primary)"
                            strokeWidth="1.5"
                          />
                          <text
                            x={x}
                            y={y + 4}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="700"
                            fill="var(--text-primary)"
                          >
                            {String(val)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              )}

              {snapshot.state.removed !== null && (
                <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  Đã lấy ra cực đại: {String(snapshot.state.removed)}
                </div>
              )}
            </div>
          )}

          {snapshot && snapshot.state.mode !== 'heap' && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {snapshot.state.entries.map((entry, idx) => {
                  const isPicked =
                    snapshot.state.mode !== 'heap' && snapshot.state.selected?.id === entry.id;
                  return (
                    <div
                      key={`${entry.id}-${idx}`}
                      className="rounded-xl border px-3 py-2 text-xs"
                      style={{
                        backgroundColor: isPicked ? 'var(--coach-bg)' : 'var(--bg-elevated)',
                        borderColor: isPicked ? 'var(--coach-border)' : 'var(--border-subtle)',
                      }}
                    >
                      <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                        {entry.id} · khóa = {entry.primary}
                      </div>
                      <div style={{ color: 'var(--text-muted)' }}>
                        Nhãn phụ: {entry.secondary}
                      </div>
                    </div>
                  );
                })}
              </div>
              {snapshot.state.selected && (
                <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  Phần tử hạng {rank}: {snapshot.state.selected.id} (khóa {snapshot.state.selected.primary})
                </div>
              )}
              {countingPreview !== null && (
                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Kiểm chứng Counting Sort thang điểm 0–30 (bước 0.1): hạng {rank} ={' '}
                  <span className="font-bold">{countingPreview}</span>
                </div>
              )}
            </div>
          )}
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
