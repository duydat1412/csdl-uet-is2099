import React, { useEffect, useMemo, useState } from 'react';
import { Surface } from '@/components/common/Surface';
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
  TreeHashInput,
  TreeHashState,
  TreeNode,
} from '../../domain/dsa/types';
import { MAX_HASH_TABLE_SIZE, runTreeHash } from '../../domain/dsa/treeHashEngine';
import { DsaPlayback } from './DsaPlayback';

export interface DsaTreeHashWorkbenchProps {
  title: string;
  caption?: string;
  input?: TreeHashInput;
}

type TreeHashTab = 'bst' | 'balanced' | 'hash';

interface PositionedNode {
  key: number | string;
  x: number;
  y: number;
  color?: 'red' | 'black';
  parentX?: number;
  parentY?: number;
}

function layoutTree(root: TreeNode | null): PositionedNode[] {
  const result: PositionedNode[] = [];
  let inIndex = 0;

  const countNodes = (node: TreeNode | null): number =>
    node ? 1 + countNodes(node.left) + countNodes(node.right) : 0;
  const total = Math.max(1, countNodes(root));

  const walk = (node: TreeNode | null, depth: number, px?: number, py?: number): { x: number; y: number } | null => {
    if (!node) return null;
    const xPos = 24 + ((inIndex + 0.5) / total) * 352;
    const leftChild = node.left ? walk(node.left, depth + 1, xPos, 24 + depth * 44) : null;
    const myIndex = inIndex;
    inIndex += 1;
    const myX = 24 + ((myIndex + 0.5) / total) * 352;
    const myY = 24 + depth * 44;
    const rightChild = node.right ? walk(node.right, depth + 1, myX, myY) : null;

    if (leftChild) {
      const idx = result.findIndex((n) => n.x === leftChild.x && n.y === leftChild.y);
      if (idx >= 0) {
        result[idx] = { ...result[idx], parentX: myX, parentY: myY };
      }
    }
    if (rightChild) {
      const idx = result.findIndex((n) => n.x === rightChild.x && n.y === rightChild.y);
      if (idx >= 0) {
        result[idx] = { ...result[idx], parentX: myX, parentY: myY };
      }
    }
    void xPos;
    void px;
    void py;
    result.push({
      key: node.key,
      x: myX,
      y: myY,
      color: node.color,
    });
    return { x: myX, y: myY };
  };

  walk(root, 0);
  return result;
}

function parseTreeKeys(raw: string): { keys: (number | string)[]; error: string | null } {
  const tokens = raw
    .split(/[\s,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  if (tokens.length === 0) return { keys: [], error: 'Cần ít nhất một khóa hợp lệ.' };
  const allNums = tokens.every((t) => /^-?\d+$/.test(t));
  if (allNums) return { keys: tokens.map(Number), error: null };
  const anyNums = tokens.some((t) => /^-?\d+$/.test(t));
  if (anyNums) return { keys: [], error: 'Khóa cây phải đồng nhất (toàn số nguyên hoặc toàn chuỗi).' };
  return { keys: tokens, error: null };
}

function parseIntList(raw: string, allowEmpty = false): { keys: number[]; error: string | null } {
  const tokens = raw
    .split(/[\s,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  if (tokens.length === 0) {
    return allowEmpty ? { keys: [], error: null } : { keys: [], error: 'Danh sách khóa nguyên không được rỗng.' };
  }
  const nums: number[] = [];
  for (const tok of tokens) {
    if (!/^-?\d+$/.test(tok)) {
      return { keys: [], error: `"${tok}" không phải số nguyên hợp lệ.` };
    }
    nums.push(Number(tok));
  }
  return { keys: nums, error: null };
}

export const DsaTreeHashWorkbench: React.FC<DsaTreeHashWorkbenchProps> = ({
  title,
  caption,
  input,
}) => {
  const initialTab: TreeHashTab =
    input?.mode === 'hash'
      ? 'hash'
      : input?.mode === 'avl' || input?.mode === 'llrb'
        ? 'balanced'
        : 'bst';

  const [tab, setTab] = useState<TreeHashTab>(initialTab);
  const [balancedKind, setBalancedKind] = useState<'avl' | 'llrb'>(
    input?.mode === 'llrb' ? 'llrb' : 'avl',
  );
  const [treeKeysText, setTreeKeysText] = useState<string>(() =>
    input && input.mode !== 'hash' ? input.keys.join(' ') : 'C B A F G H D E',
  );
  const [deleteKeyText, setDeleteKeyText] = useState<string>(() =>
    input && input.mode !== 'hash' && input.deleteKey !== undefined ? String(input.deleteKey) : '',
  );

  const [hashSizeText, setHashSizeText] = useState<string>(() =>
    input?.mode === 'hash' ? String(input.size) : '11',
  );
  const [hashKeysText, setHashKeysText] = useState<string>(() =>
    input?.mode === 'hash' ? input.keys.join(' ') : '34 45 14 11 0 28 22 78 20 5 33',
  );
  const [lookupKeysText, setLookupKeysText] = useState<string>(() =>
    input?.mode === 'hash' ? input.lookupKeys.join(' ') : '11 1',
  );

  const parsedTreeKeys = useMemo(() => parseTreeKeys(treeKeysText), [treeKeysText]);
  const parsedHashKeys = useMemo(() => parseIntList(hashKeysText, true), [hashKeysText]);
  const parsedLookupKeys = useMemo(() => parseIntList(lookupKeysText, true), [lookupKeysText]);

  const validationError = useMemo(() => {
    if (tab !== 'hash') {
      return parsedTreeKeys.error;
    }
    const rawSize = hashSizeText.trim();
    const numericSize = Number(rawSize);
    if (
      !/^\d+$/.test(rawSize) ||
      !Number.isSafeInteger(numericSize) ||
      numericSize <= 0 ||
      numericSize > MAX_HASH_TABLE_SIZE
    ) {
      return `Dung lượng bảng băm M phải nằm trong khoảng 1–${MAX_HASH_TABLE_SIZE} để hiển thị an toàn.`;
    }
    return parsedHashKeys.error ?? parsedLookupKeys.error;
  }, [tab, parsedTreeKeys.error, hashSizeText, parsedHashKeys.error, parsedLookupKeys.error]);

  const effectiveInput: TreeHashInput | null = useMemo(() => {
    if (validationError) return null;
    if (tab === 'hash') {
      return {
        mode: 'hash',
        size: Number(hashSizeText.trim()),
        keys: parsedHashKeys.keys,
        lookupKeys: parsedLookupKeys.keys,
      };
    }
    const delTrim = deleteKeyText.trim();
    const isNumTree = parsedTreeKeys.keys.length > 0 && typeof parsedTreeKeys.keys[0] === 'number';
    const coercedDelete =
      tab === 'bst' && delTrim.length > 0
        ? isNumTree && /^-?\d+$/.test(delTrim)
          ? Number(delTrim)
          : delTrim
        : undefined;
    return {
      mode: tab === 'bst' ? 'bst' : balancedKind,
      keys: parsedTreeKeys.keys,
      deleteKey: coercedDelete,
    };
  }, [validationError, tab, hashSizeText, parsedHashKeys.keys, parsedLookupKeys.keys, deleteKeyText, parsedTreeKeys.keys, balancedKind]);

  const run: DsaRun<TreeHashState> = useMemo(() => {
    if (!effectiveInput) return [];
    return runTreeHash(effectiveInput);
  }, [effectiveInput]);

  const [activeIndex, setActiveIndex] = useState(0);
  const resetKey = `${tab}|${JSON.stringify(effectiveInput)}`;
  useEffect(() => {
    setActiveIndex(0);
  }, [resetKey]);

  const snapshot = run[Math.min(activeIndex, Math.max(0, run.length - 1))];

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
        value={tab}
        onValueChange={(nextTab) => {
          if (nextTab === 'bst' || nextTab === 'balanced' || nextTab === 'hash') {
            setTab(nextTab);
          }
        }}
        className="space-y-4"
      >
        <div
          data-testid="dsa-tree-tabs-scroll"
          className="max-w-full min-w-0 overflow-x-auto"
        >
          <TabsList aria-label="Chế độ Cây và Bảng băm" className="w-max min-w-full sm:min-w-0 max-w-2xl">
            {(
              [
                ['bst', 'BST & Xóa Hibbard'],
                ['balanced', 'AVL / LLRB Cân bằng'],
                ['hash', 'Bảng băm (Chaining / Probing)'],
              ] as const
            ).map(([id, label]) => (
              <TabsTab key={id} value={id} className="text-xs cursor-pointer">
                {label}
              </TabsTab>
            ))}
            <TabsIndicator />
          </TabsList>
        </div>

        {(['bst', 'balanced', 'hash'] as const).map((tabId) => (
          <TabsPanel key={tabId} keepMounted value={tabId} className="pt-0 space-y-4">
            {tab === tabId && (
              <>

      {tab !== 'hash' ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <label className="space-y-1 block sm:col-span-2">
            <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Dãy khóa chèn (cách nhau bằng khoảng trắng/dấu phẩy)
            </span>
            <input
              type="text"
              value={treeKeysText}
              onChange={(e) => setTreeKeysText(e.target.value)}
              className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </label>
          {tab === 'bst' ? (
            <label className="space-y-1 block">
              <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Khóa xóa cuối (tùy chọn)
              </span>
              <input
                type="text"
                value={deleteKeyText}
                onChange={(e) => setDeleteKeyText(e.target.value)}
                placeholder="Ví dụ: M"
                className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
          ) : (
            <div className="space-y-1 block">
              <span className="font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                Biến thể cân bằng
              </span>
              <Select
                value={balancedKind}
                onValueChange={(val) => {
                  if (val === 'avl' || val === 'llrb') setBalancedKind(val);
                }}
              >
                <SelectTrigger aria-label="Biến thể cân bằng" className="w-full cursor-pointer">
                  <SelectValue>
                    {balancedKind === 'avl' ? 'Cây AVL (xoay đơn / kép)' : 'Cây Đỏ-Đen LLRB'}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="avl">Cây AVL (xoay đơn / kép)</SelectItem>
                  <SelectItem value="llrb">Cây Đỏ-Đen LLRB</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <label className="space-y-1 block">
            <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Kích thước M
            </span>
            <input
              type="text"
              value={hashSizeText}
              onChange={(e) => setHashSizeText(e.target.value)}
              className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </label>
          <label className="space-y-1 block">
            <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Khóa chèn (số nguyên)
            </span>
            <input
              type="text"
              value={hashKeysText}
              onChange={(e) => setHashKeysText(e.target.value)}
              className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </label>
          <label className="space-y-1 block">
            <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Khóa tra cứu mẫu
            </span>
            <input
              type="text"
              value={lookupKeysText}
              onChange={(e) => setLookupKeysText(e.target.value)}
              className="w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </label>
        </div>
      )}

      {validationError ? (
        <div
          role="alert"
          className="rounded-xl border px-3 py-2 text-xs font-medium"
          style={{
            backgroundColor: 'var(--coach-bg)',
            borderColor: 'var(--coach-border)',
            color: 'var(--coach-text)',
          }}
        >
          {validationError}
        </div>
      ) : (
        <div className="space-y-3">
          <DsaPlayback steps={run} activeIndex={activeIndex} onIndexChange={setActiveIndex} />

          {snapshot && snapshot.state.mode !== 'hash' && (
            <div className="space-y-3">
              <div className="overflow-x-auto">
                <svg
                  role="img"
                  aria-label="Sơ đồ cây tìm kiếm"
                  viewBox="0 0 400 220"
                  className="w-full max-w-[460px] h-48 mx-auto"
                >
                  {layoutTree(snapshot.state.root).map((node) => (
                    <g key={`${String(node.key)}-${node.x}-${node.y}`}>
                      {node.parentX !== undefined && node.parentY !== undefined && (
                        <line
                          x1={node.parentX}
                          y1={node.parentY}
                          x2={node.x}
                          y2={node.y}
                          stroke={node.color === 'red' ? '#dc2626' : 'var(--border-strong)'}
                          strokeWidth={node.color === 'red' ? 2.5 : 1.5}
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={13}
                        fill="var(--bg-elevated)"
                        stroke={node.color === 'red' ? '#dc2626' : 'var(--accent-primary)'}
                        strokeWidth="1.5"
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill="var(--text-primary)"
                      >
                        {String(node.key)}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div
                  className="rounded-xl border p-2.5 space-y-1"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <span className="font-bold">Sự kiện:</span> {snapshot.state.event} ·{' '}
                    <span className="font-bold">So sánh tối đa:</span> {snapshot.state.maxComparisons}
                  </div>
                  <div className="font-mono">
                    <span className="font-bold">Preorder:</span> {snapshot.state.preorder.join(' ') || '—'}
                  </div>
                </div>
                <div
                  className="rounded-xl border p-2.5 space-y-1 font-mono"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <span className="font-bold">Inorder:</span> {snapshot.state.inorder.join(' ') || '—'}
                  </div>
                  <div>
                    <span className="font-bold">Postorder:</span> {snapshot.state.postorder.join(' ') || '—'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {snapshot && snapshot.state.mode === 'hash' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
                <div
                  className="rounded-xl border p-3 space-y-2"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                    Separate Chaining
                  </div>
                  <div className="space-y-1 font-mono">
                    {snapshot.state.chains.map((bucket, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="w-7 text-right font-bold" style={{ color: 'var(--text-muted)' }}>
                          [{idx}]
                        </span>
                        <span className="truncate">
                          {bucket.length > 0 ? bucket.join(' -> ') : 'null'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-xl border p-3 space-y-2"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                    Linear Probing
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 font-mono">
                    {snapshot.state.slots.map((slot, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border px-2 py-1 text-center"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                        }}
                      >
                        <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                          [{idx}]
                        </div>
                        <div className="font-bold">{slot === null ? '—' : slot}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {snapshot.state.events.length > 0 && (
                <div
                  className="rounded-xl border p-2.5 text-xs space-y-1"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  {(() => {
                    const probingInserts = snapshot.state.events.filter(
                      (e) => e.method === 'probing' && e.operation === 'insert',
                    );
                    const probingLookups = snapshot.state.events.filter(
                      (e) => e.method === 'probing' && e.operation === 'lookup',
                    );
                    const avgInsert =
                      probingInserts.length > 0
                        ? (
                            probingInserts.reduce((s, e) => s + e.probes, 0) / probingInserts.length
                          ).toFixed(2)
                        : '0.00';
                    const avgLookup =
                      probingLookups.length > 0
                        ? (
                            probingLookups.reduce((s, e) => s + e.probes, 0) / probingLookups.length
                          ).toFixed(2)
                        : '0.00';
                    return (
                      <div>
                        Trung bình Linear Probing · Chèn: <span className="font-bold">{avgInsert}</span> ·
                        Tra cứu mẫu: <span className="font-bold">{avgLookup}</span>
                      </div>
                    );
                  })()}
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
