import React, { useEffect, useMemo, useState } from 'react';
import { DsaRun, GraphEdge, GraphInput, GraphState } from '../../domain/dsa/types';
import { fuelForReturnRoutes, pathTo, runGraph } from '../../domain/dsa/graphEngine';
import { DsaPlayback } from './DsaPlayback';

export interface DsaGraphWorkbenchProps {
  title: string;
  caption?: string;
  input?: GraphInput;
}

const DEFAULT_GRAPH_INPUT: GraphInput = {
  algorithm: 'bfs',
  vertices: [
    { id: '0', x: 60, y: 110 },
    { id: '1', x: 170, y: 45 },
    { id: '2', x: 290, y: 45 },
    { id: '3', x: 170, y: 175 },
    { id: '4', x: 290, y: 175 },
    { id: '5', x: 355, y: 110 },
  ],
  edges: [
    { from: '0', to: '3', weight: 1 },
    { from: '0', to: '5', weight: 1 },
    { from: '1', to: '2', weight: 1 },
    { from: '1', to: '4', weight: 1 },
    { from: '1', to: '5', weight: 1 },
    { from: '2', to: '3', weight: 1 },
    { from: '2', to: '4', weight: 1 },
    { from: '3', to: '4', weight: 1 },
    { from: '3', to: '5', weight: 1 },
    { from: '4', to: '5', weight: 1 },
  ],
  directed: false,
  sources: ['0'],
};

const DEFAULT_DAG_INPUT: GraphInput = {
  algorithm: 'topological',
  vertices: [
    { id: '0', x: 60, y: 60 },
    { id: '1', x: 175, y: 45 },
    { id: '2', x: 60, y: 165 },
    { id: '3', x: 285, y: 65 },
    { id: '4', x: 175, y: 165 },
    { id: '5', x: 350, y: 145 },
  ],
  edges: [
    { from: '0', to: '1', weight: 1 },
    { from: '0', to: '5', weight: 1 },
    { from: '2', to: '0', weight: 1 },
    { from: '2', to: '3', weight: 1 },
    { from: '3', to: '5', weight: 1 },
    { from: '4', to: '2', weight: 1 },
  ],
  directed: true,
  sources: ['4'],
};

const DEFAULT_MST_INPUT: GraphInput = {
  algorithm: 'prim',
  vertices: DEFAULT_GRAPH_INPUT.vertices,
  edges: [
    { from: '0', to: '3', weight: 5 },
    { from: '0', to: '5', weight: 9 },
    { from: '1', to: '2', weight: 7 },
    { from: '1', to: '4', weight: 3 },
    { from: '1', to: '5', weight: 4 },
    { from: '2', to: '3', weight: 2 },
    { from: '2', to: '4', weight: 8 },
    { from: '3', to: '4', weight: 8 },
    { from: '3', to: '5', weight: 6 },
    { from: '4', to: '5', weight: 1 },
  ],
  directed: false,
  sources: ['0'],
};

const DEFAULT_DIJKSTRA_INPUT: GraphInput = {
  algorithm: 'dijkstra',
  vertices: [
    { id: 'A', x: 55, y: 55 },
    { id: 'B', x: 55, y: 170 },
    { id: 'X', x: 185, y: 75 },
    { id: 'Y', x: 335, y: 55 },
    { id: 'Z', x: 335, y: 170 },
  ],
  edges: [
    { from: 'A', to: 'X', weight: 1 },
    { from: 'X', to: 'Y', weight: 1 },
    { from: 'X', to: 'Z', weight: 2 },
    { from: 'A', to: 'Y', weight: 9 },
    { from: 'B', to: 'Z', weight: 10 },
  ],
  directed: false,
  sources: ['A', 'B'],
};

function edgeMatches(a: GraphEdge, b: GraphEdge, directed: boolean): boolean {
  if (a.from === b.from && a.to === b.to && a.weight === b.weight) return true;
  if (!directed && a.from === b.to && a.to === b.from && a.weight === b.weight) return true;
  return false;
}

export const DsaGraphWorkbench: React.FC<DsaGraphWorkbenchProps> = ({
  title,
  caption,
  input,
}) => {
  const initialBase = input ?? DEFAULT_GRAPH_INPUT;
  const [base, setBase] = useState<GraphInput>(initialBase);
  const [algorithm, setAlgorithm] = useState<GraphInput['algorithm']>(initialBase.algorithm);
  const [sources, setSources] = useState<string[]>(
    () =>
      initialBase.sources && initialBase.sources.length > 0
        ? [...initialBase.sources]
        : [initialBase.vertices[0]?.id ?? '0'],
  );

  const inputSig = JSON.stringify(input ?? null);
  useEffect(() => {
    const next = input ?? DEFAULT_GRAPH_INPUT;
    setBase(next);
    setAlgorithm(next.algorithm);
    setSources(
      next.sources && next.sources.length > 0 ? [...next.sources] : [next.vertices[0]?.id ?? '0'],
    );
  }, [inputSig]); // eslint-disable-line react-hooks/exhaustive-deps

  const applyPreset = (preset: GraphInput, overrideAlgo?: GraphInput['algorithm']) => {
    setBase(preset);
    setAlgorithm(overrideAlgo ?? preset.algorithm);
    setSources(
      preset.sources && preset.sources.length > 0
        ? [...preset.sources]
        : [preset.vertices[0]?.id ?? '0'],
    );
  };

  const handleAlgorithmChange = (nextAlgo: GraphInput['algorithm']) => {
    if (nextAlgo === 'topological' && !base.directed) {
      applyPreset(DEFAULT_DAG_INPUT, 'topological');
      return;
    }
    if ((nextAlgo === 'prim' || nextAlgo === 'kruskal') && base.directed) {
      applyPreset(DEFAULT_MST_INPUT, nextAlgo);
      return;
    }
    setAlgorithm(nextAlgo);
  };

  const effectiveInput: GraphInput = useMemo(
    () => ({
      ...base,
      algorithm,
      sources,
    }),
    [base, algorithm, sources],
  );

  const run: DsaRun<GraphState> = useMemo(() => runGraph(effectiveInput), [effectiveInput]);

  const [activeIndex, setActiveIndex] = useState(0);
  const resetKey = `${algorithm}|${sources.join(',')}|${base.vertices.length}|${base.edges.length}`;
  useEffect(() => {
    setActiveIndex(0);
  }, [resetKey]);

  const snapshot = run[Math.min(activeIndex, Math.max(0, run.length - 1))];
  const finalState = run[run.length - 1]?.state;

  const toggleSource = (id: string) => {
    setSources((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const vertexMap = useMemo(
    () => new Map(base.vertices.map((v) => [v.id, v])),
    [base.vertices],
  );

  const showWeightedReturnFuel =
    algorithm === 'dijkstra' && sources.length > 1 && finalState && finalState.issue === null;

  const returnFuelSummary = useMemo(() => {
    if (!showWeightedReturnFuel || !finalState) return null;
    const routes: readonly string[][] = [];
    for (const v of base.vertices) {
      if (sources.includes(v.id)) continue;
      const route = pathTo(finalState, v.id);
      if (route && route.length >= 2) {
        (routes as string[][]).push([...route]);
      }
    }
    return {
      routes,
      fuel: fuelForReturnRoutes(routes),
    };
  }, [showWeightedReturnFuel, finalState, base.vertices, sources]);

  return (
    <section
      className="rounded-2xl border p-4 sm:p-5 space-y-4"
      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
    >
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

      <div className="flex flex-wrap gap-1.5 text-xs">
        {[
          { label: 'Mẫu BFS 2024 (Vô hướng)', preset: DEFAULT_GRAPH_INPUT },
          { label: 'Mẫu DAG Tô-pô (Có hướng)', preset: DEFAULT_DAG_INPUT },
          { label: 'Mẫu MST 2023 (Trọng số)', preset: DEFAULT_MST_INPUT },
          { label: 'Mẫu Dijkstra Đa nguồn', preset: DEFAULT_DIJKSTRA_INPUT },
        ].map(({ label, preset }) => (
          <button
            key={label}
            type="button"
            onClick={() => applyPreset(preset)}
            className="px-2.5 py-1 rounded-lg border font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1 block">
          <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Thuật toán đồ thị ({base.directed ? 'Có hướng' : 'Vô hướng'})
          </span>
          <select
            value={algorithm}
            onChange={(e) => handleAlgorithmChange(e.target.value as GraphInput['algorithm'])}
            className="w-full rounded-lg border px-2.5 py-1.5"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <option value="bfs">BFS (Đường đi ít cạnh nhất)</option>
            <option value="dfs">DFS (Duyệt sâu & liên thông)</option>
            <option value="topological">Sắp xếp Tô-pô (DAG)</option>
            <option value="prim" disabled={base.directed}>
              Cây khung nhỏ nhất Prim {base.directed ? '(chỉ vô hướng)' : ''}
            </option>
            <option value="kruskal" disabled={base.directed}>
              Cây khung nhỏ nhất Kruskal {base.directed ? '(chỉ vô hướng)' : ''}
            </option>
            <option value="dijkstra">Dijkstra (Đơn / Đa nguồn)</option>
          </select>
        </label>

        <div className="space-y-1">
          <span className="font-semibold block" style={{ color: 'var(--text-secondary)' }}>
            Đỉnh xuất phát (chọn 1 hoặc nhiều nguồn)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {base.vertices.map((v) => {
              const active = sources.includes(v.id);
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => toggleSource(v.id)}
                  className="px-2.5 py-1 rounded-lg border text-xs font-mono font-semibold cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                    color: active ? '#fff' : 'var(--text-primary)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  }}
                >
                  {v.id}
                </button>
              );
            })}
            {algorithm === 'dijkstra' && sources.length > 1 && (
              <span
                className="px-2 py-1 rounded-lg border text-[11px] font-mono"
                style={{
                  backgroundColor: 'var(--coach-bg)',
                  borderColor: 'var(--coach-border)',
                  color: 'var(--coach-text)',
                }}
              >
                0 (ảo) → {sources.join(', ')}
              </span>
            )}
          </div>
        </div>
      </div>

      {snapshot?.state.issue && (
        <div
          role="alert"
          className="rounded-xl border px-3 py-2 text-xs font-medium"
          style={{
            backgroundColor: 'var(--coach-bg)',
            borderColor: 'var(--coach-border)',
            color: 'var(--coach-text)',
          }}
        >
          {snapshot.label}
        </div>
      )}

      <DsaPlayback steps={run} activeIndex={activeIndex} onIndexChange={setActiveIndex} />

      {snapshot && (
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <svg
              role="img"
              aria-label="Đồ thị"
              viewBox="0 0 420 225"
              className="w-full max-w-[480px] h-52 mx-auto"
            >
              {base.directed && (
                <defs>
                  <marker
                    id="dsa-arrow"
                    markerWidth="8"
                    markerHeight="8"
                    refX="18"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L6,3 z" fill="var(--border-strong)" />
                  </marker>
                </defs>
              )}

              {base.edges.map((edge, idx) => {
                const fromV = vertexMap.get(edge.from);
                const toV = vertexMap.get(edge.to);
                if (!fromV || !toV) return null;
                const isSelected =
                  snapshot.state.selectedEdges.some((sel) => edgeMatches(sel, edge, base.directed)) ||
                  snapshot.state.edgeTo[edge.to] === edge.from ||
                  (!base.directed && snapshot.state.edgeTo[edge.from] === edge.to);
                const mx = (fromV.x + toV.x) / 2;
                const my = (fromV.y + toV.y) / 2;

                return (
                  <g key={`${edge.from}-${edge.to}-${idx}`}>
                    <line
                      x1={fromV.x}
                      y1={fromV.y}
                      x2={toV.x}
                      y2={toV.y}
                      stroke={isSelected ? 'var(--accent-primary)' : 'var(--border-strong)'}
                      strokeWidth={isSelected ? 3 : 1.5}
                      markerEnd={base.directed ? 'url(#dsa-arrow)' : undefined}
                    />
                    {edge.weight !== 1 && (
                      <text
                        x={mx}
                        y={my - 4}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill="var(--text-secondary)"
                      >
                        {edge.weight}
                      </text>
                    )}
                  </g>
                );
              })}

              {base.vertices.map((v) => {
                const isMarked = snapshot.state.marked.includes(v.id);
                const isSource = sources.includes(v.id);
                return (
                  <g key={v.id}>
                    <circle
                      cx={v.x}
                      cy={v.y}
                      r={15}
                      fill={isMarked ? 'var(--accent-primary)' : 'var(--bg-elevated)'}
                      stroke={isSource ? 'var(--coach-border)' : 'var(--accent-primary)'}
                      strokeWidth={isSource ? 2.5 : 1.5}
                    />
                    <text
                      x={v.x}
                      y={v.y + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={isMarked ? '#fff' : 'var(--text-primary)'}
                    >
                      {v.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div
              className="rounded-xl border p-2.5 space-y-1 font-mono"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <span className="font-bold">marked:</span>{' '}
                {snapshot.state.marked.join(', ') || '—'}
              </div>
              <div>
                <span className="font-bold">distTo:</span>{' '}
                {Object.entries(snapshot.state.distTo)
                  .map(([k, v]) => `${k}:${v ?? '∞'}`)
                  .join(' ')}
              </div>
              <div>
                <span className="font-bold">edgeTo:</span>{' '}
                {Object.entries(snapshot.state.edgeTo)
                  .map(([k, v]) => `${k}:${v ?? 'null'}`)
                  .join(' ')}
              </div>
            </div>

            <div
              className="rounded-xl border p-2.5 space-y-1 font-mono"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              {snapshot.state.queue.length > 0 && (
                <div>
                  <span className="font-bold">Hàng đợi / PQ:</span>{' '}
                  {snapshot.state.queue.map((q) => `${q.vertex}(${q.priority})`).join(' ')}
                </div>
              )}
              {snapshot.state.order.length > 0 && (
                <div>
                  <span className="font-bold">Tô-pô:</span> {snapshot.state.order.join(' -> ')}
                </div>
              )}
              {(algorithm === 'prim' || algorithm === 'kruskal') && (
                <div>
                  <span className="font-bold">Tổng trọng số MST:</span> {snapshot.state.totalWeight}
                </div>
              )}
              {Object.keys(snapshot.state.components).length > 0 && (
                <div>
                  <span className="font-bold">Kruskal Forest:</span>{' '}
                  {Object.entries(snapshot.state.components)
                    .map(([k, v]) => `${k}→${v}`)
                    .join(' ')}
                </div>
              )}
            </div>
          </div>

          {returnFuelSummary && returnFuelSummary.routes.length > 0 && (
            <div
              className="rounded-xl border p-3 text-xs space-y-1"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                Tuyến nhanh nhất & Nhiên liệu lượt về (theo chặng)
              </div>
              <div className="font-mono space-y-0.5">
                {returnFuelSummary.routes.map((route) => (
                  <div key={route.join('->')}>{route.join(' → ')}</div>
                ))}
              </div>
              <div className="font-mono font-semibold" style={{ color: 'var(--accent-primary)' }}>
                Tổng lượt xuất phát về:{' '}
                {Object.entries(returnFuelSummary.fuel)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(' · ')}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
