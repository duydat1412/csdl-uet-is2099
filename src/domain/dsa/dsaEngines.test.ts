import { describe, expect, it } from 'vitest';
import { makeComplexityInput, runLinear } from './linearComplexityEngine';
import { findScoreByCounting, runSortHeap } from './sortingHeapEngine';
import { runTreeHash } from './treeHashEngine';
import { fuelForReturnRoutes, pathTo, runGraph } from './graphEngine';
import { ComplexityAlgorithm, GraphEdge, GraphState, LinearState, SortHeapState, SortItem, TreeHashState, TreeNode } from './types';

function runComplexity(algorithm: ComplexityAlgorithm, values: readonly number[], key?: number) {
  const run = runLinear({ mode: 'complexity', algorithm, values, key });
  const last = run[run.length - 1]?.state;
  if (!last || last.mode !== 'complexity') throw new Error('Expected complexity state');
  return last;
}

describe('linearComplexityEngine (Task 4)', () => {
  it('counts Princeton-style array operations and preserves the faulty variant', () => {
    expect(runComplexity('merge-2024', [2, 3, 4, 1])).toMatchObject({
      arrayAccesses: 18,
      comparisons: 1,
    });
    expect(runComplexity('merge-2024', [1, 2, 3, 4])).toMatchObject({
      arrayAccesses: 22,
      comparisons: 3,
    });
    expect(runComplexity('merge-2024', [1, 2, 3])).toMatchObject({
      arrayAccesses: 16,
      comparisons: 2,
    });
    expect(runComplexity('merge-2024', [1, 2])).toMatchObject({
      arrayAccesses: 8,
      comparisons: 0,
    });
    expect(runComplexity('sink-2022', [9, 8, 7])).toMatchObject({
      arrayAccesses: 4,
      comparisons: 2,
    });
    expect(runComplexity('sink-2022', [1, 8, 7])).toMatchObject({
      arrayAccesses: 8,
      comparisons: 2,
    });
    expect(runComplexity('binary', [1, 3, 5], 4)).toMatchObject({
      foundIndex: -1,
      comparisons: 2,
    });
    expect(runComplexity('binary-2023', [1, 3, 5], 4)).toMatchObject({
      foundIndex: 1,
      comparisons: 1,
    });
    expect(runComplexity('binary-2023', [1, 3, 5], 3)).toMatchObject({
      foundIndex: 0,
    });

    const mergeBest = makeComplexityInput('merge-2024', 4, 'best');
    const mergeWorst = makeComplexityInput('merge-2024', 4, 'worst');
    expect(runLinear(mergeBest).at(-1)?.state).toMatchObject({ arrayAccesses: 18, comparisons: 1 });
    expect(runLinear(mergeWorst).at(-1)?.state).toMatchObject({ arrayAccesses: 22, comparisons: 3 });
  });

  it('continues after an empty stack or queue', () => {
    const emptyOpsRun = runLinear({
      mode: 'stack-queue',
      operations: [
        { kind: 'pop' },
        { kind: 'dequeue' },
        { kind: 'enqueue', value: 7 },
        { kind: 'dequeue' },
      ],
    });
    const returnedAfterEmptyPopsThenEnqueue7 = [
      (emptyOpsRun[1].state as Extract<LinearState, { mode: 'stack-queue' }>).returned,
      (emptyOpsRun[2].state as Extract<LinearState, { mode: 'stack-queue' }>).returned,
      (emptyOpsRun[4].state as Extract<LinearState, { mode: 'stack-queue' }>).returned,
    ];
    expect(returnedAfterEmptyPopsThenEnqueue7).toEqual([null, null, 7]);

    const revRun = runLinear({
      mode: 'stack-queue',
      operations: [
        { kind: 'enqueue', value: 7 },
        { kind: 'enqueue', value: 6 },
        { kind: 'enqueue', value: 5 },
        { kind: 'reverseQueue' },
      ],
    });
    const finalRev = revRun[revRun.length - 1].state as Extract<
      LinearState,
      { mode: 'stack-queue' }
    >;
    expect(finalRev.queue).toEqual([5, 6, 7]);
  });

  it('compresses a weighted Union-Find path', () => {
    const ufRun = runLinear({
      mode: 'union-find',
      variant: 'weighted-compressed',
      size: 4,
      pairs: [
        [0, 1],
        [2, 3],
        [0, 2],
        [3, 0],
      ],
    });
    const last = ufRun[ufRun.length - 1].state as Extract<LinearState, { mode: 'union-find' }>;
    expect(last.id).toEqual([0, 0, 0, 0]);
  });
});

describe('sortingHeapEngine (Task 5)', () => {
  const sampleItems: readonly SortItem[] = [
    { id: 'A', primary: 2, secondary: '101' },
    { id: 'B', primary: 1, secondary: '102' },
    { id: 'C', primary: 2, secondary: '103' },
  ];

  it('keeps equal-key input order with stable sorts', () => {
    const insState = runSortHeap({
      mode: 'sort',
      algorithm: 'insertion',
      entries: sampleItems,
      seed: 17,
    }).at(-1)?.state as Extract<SortHeapState, { mode: 'sort' | 'select' }>;

    const mergeState = runSortHeap({
      mode: 'sort',
      algorithm: 'merge',
      entries: sampleItems,
      seed: 17,
    }).at(-1)?.state as Extract<SortHeapState, { mode: 'sort' | 'select' }>;

    const quickState = runSortHeap({
      mode: 'sort',
      algorithm: 'quick',
      entries: sampleItems,
      seed: 17,
    }).at(-1)?.state as Extract<SortHeapState, { mode: 'sort' | 'select' }>;

    const insertionIds = insState.entries.map((e) => e.id);
    const mergeIds = mergeState.entries.map((e) => e.id);
    const quickPrimaryKeys = quickState.entries.map((e) => e.primary);

    expect(insertionIds).toEqual(['B', 'A', 'C']);
    expect(mergeIds).toEqual(insertionIds);
    expect(quickPrimaryKeys).toEqual([1, 2, 2]);
  });

  it('selects duplicate scores including both endpoints', () => {
    const scoreItems: readonly SortItem[] = [
      { id: 's1', primary: 0, secondary: 'Thí sinh 1' },
      { id: 's2', primary: 30, secondary: 'Thí sinh 2' },
      { id: 's3', primary: 30, secondary: 'Thí sinh 3' },
    ];
    const seed17Select = {
      mode: 'select' as const,
      entries: scoreItems,
      rank: 2,
      seed: 17,
    };

    expect(runSortHeap(seed17Select)).toEqual(runSortHeap(seed17Select));
    const selectSecond = runSortHeap(seed17Select).at(-1)?.state as Extract<
      SortHeapState,
      { mode: 'sort' | 'select' }
    >;
    expect(selectSecond.selected?.primary).toBe(30);

    expect([1, 2, 3].map((rank) => findScoreByCounting([0, 30, 30], rank))).toEqual([30, 30, 0]);
    expect(findScoreByCounting([0, 30], 0)).toBeNull();
    expect(findScoreByCounting([0, 30.5], 1)).toBeNull();
  });

  it('replays 1-based heap operations', () => {
    const base2024 = [9, 8, 7, 2, 4, 3];
    const insert10 = runSortHeap({
      mode: 'heap',
      action: 'insert',
      keys: [...base2024],
      key: 10,
    }).at(-1)?.state as Extract<SortHeapState, { mode: 'heap' }>;
    expect(insert10.heap).toEqual([null, 10, 8, 9, 2, 4, 3, 7]);

    const delMaxFrom2024 = runSortHeap({
      mode: 'heap',
      action: 'delMax',
      keys: [...base2024],
    }).at(-1)?.state as Extract<SortHeapState, { mode: 'heap' }>;
    expect(delMaxFrom2024).toMatchObject({ heap: [null, 8, 4, 7, 2, 3], removed: 9 });

    const heapified = runSortHeap({
      mode: 'heap',
      action: 'heapify',
      keys: [2, 4, 9, 3, 8, 7],
    }).at(-1)?.state as Extract<SortHeapState, { mode: 'heap' }>;
    expect(heapified.heap).toEqual([null, 9, 8, 7, 3, 4, 2]);

    const emptyDelMax = runSortHeap({
      mode: 'heap',
      action: 'delMax',
      keys: [],
    }).at(-1)?.state as Extract<SortHeapState, { mode: 'heap' }>;
    expect(emptyDelMax).toMatchObject({ heap: [null], removed: null });
  });
});

function validateLlrb(root: TreeNode | null): string[] {
  const errors: string[] = [];
  if (!root) return errors;
  if (root.color === 'red') errors.push(`Root ${String(root.key)} is red`);

  const check = (node: TreeNode | null): number => {
    if (!node) return 1;
    if (node.right?.color === 'red') {
      errors.push(`Right red link at ${String(node.key)}`);
    }
    if (node.color === 'red' && node.left?.color === 'red') {
      errors.push(`Consecutive red links at ${String(node.key)}`);
    }
    const leftBh = check(node.left);
    const rightBh = check(node.right);
    if (leftBh !== rightBh) {
      errors.push(`Unequal black height at ${String(node.key)}: ${leftBh} vs ${rightBh}`);
    }
    return leftBh + (node.color === 'red' ? 0 : 1);
  };

  check(root);
  return errors;
}

describe('treeHashEngine (Task 6)', () => {
  it('deletes the BST root using its successor', () => {
    const bst2022 = runTreeHash({
      mode: 'bst',
      keys: ['C', 'B', 'A', 'F', 'G', 'H', 'D', 'E'],
    }).at(-1)?.state as Extract<TreeHashState, { mode: 'bst' | 'avl' | 'llrb' }>;
    expect(bst2022.preorder).toEqual(['C', 'B', 'A', 'F', 'D', 'E', 'G', 'H']);

    const bst2023Run = runTreeHash({
      mode: 'bst',
      keys: ['M', 'B', 'D', 'C', 'A', 'S', 'H', 'P', 'E'],
      deleteKey: 'M',
    });
    const bst2023BeforeDelete = bst2023Run.at(-2)?.state as Extract<
      TreeHashState,
      { mode: 'bst' | 'avl' | 'llrb' }
    >;
    const bst2023AfterDelete = bst2023Run.at(-1)?.state as Extract<
      TreeHashState,
      { mode: 'bst' | 'avl' | 'llrb' }
    >;
    expect(bst2023BeforeDelete.maxComparisons).toBe(5);
    expect(bst2023AfterDelete.root?.key).toBe('P');
  });

  it('records each AVL rotation in double cases', () => {
    const eventsOf = (keys: number[]) =>
      runTreeHash({ mode: 'avl', keys })
        .map((s) => (s.state.mode !== 'hash' ? s.state.event : null))
        .filter((e): e is 'rotate-left' | 'rotate-right' => e === 'rotate-left' || e === 'rotate-right');

    expect(eventsOf([30, 10, 20])).toEqual(['rotate-left', 'rotate-right']);
    expect(eventsOf([10, 30, 20])).toEqual(['rotate-right', 'rotate-left']);
    expect(eventsOf([30, 20, 10])).toEqual(['rotate-right']);
    expect(eventsOf([10, 20, 30])).toEqual(['rotate-left']);
  });

  it('preserves LLRB invariants after each insertion', () => {
    const llrbRun = runTreeHash({
      mode: 'llrb',
      keys: ['S', 'E', 'A', 'R', 'C', 'H', 'X', 'M', 'P', 'L'],
    });
    const finalLlrb = llrbRun.at(-1)?.state as Extract<
      TreeHashState,
      { mode: 'bst' | 'avl' | 'llrb' }
    >;
    expect(validateLlrb(finalLlrb.root)).toEqual([]);
  });

  it('bounds full-table probes and normalizes negative keys', () => {
    const keys2024 = [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33];
    const hash2024 = runTreeHash({
      mode: 'hash',
      size: 11,
      keys: [...keys2024, 99],
      lookupKeys: [11, 1],
    }).at(-1)?.state as Extract<TreeHashState, { mode: 'hash' }>;

    expect(hash2024.slots).toEqual([11, 34, 45, 14, 0, 22, 28, 78, 5, 20, 33]);
    const fullTableLookupOfMissing = hash2024.events.find(
      (e) => e.operation === 'lookup' && e.method === 'probing' && e.key === 1,
    );
    const fullTableLookupOf11 = hash2024.events.find(
      (e) => e.operation === 'lookup' && e.method === 'probing' && e.key === 11,
    );
    const extraInsertion = hash2024.events.find(
      (e) => e.operation === 'insert' && e.method === 'probing' && e.key === 99,
    );

    expect(fullTableLookupOfMissing).toMatchObject({ status: 'missing', probes: 11 });
    expect(fullTableLookupOf11).toMatchObject({ status: 'found', probes: 1 });
    expect(extraInsertion).toMatchObject({ status: 'full', probes: 11 });

    const negHash = runTreeHash({
      mode: 'hash',
      size: 3,
      keys: [-1],
      lookupKeys: [],
    }).at(-1)?.state as Extract<TreeHashState, { mode: 'hash' }>;
    expect(negHash.slots).toEqual([null, null, -1]);
  });
});

describe('graphEngine (Task 7)', () => {
  const vertices6 = [0, 1, 2, 3, 4, 5].map((n, i) => ({
    id: String(n),
    x: 60 + (i % 3) * 110,
    y: 45 + Math.floor(i / 3) * 90,
  }));

  const bfs2024Edges: readonly GraphEdge[] = [
    ['0', '3'],
    ['0', '5'],
    ['1', '2'],
    ['1', '4'],
    ['1', '5'],
    ['2', '3'],
    ['2', '4'],
    ['3', '4'],
    ['3', '5'],
    ['4', '5'],
  ].map(([from, to]) => ({ from, to, weight: 1 }));

  const mst2023Edges: readonly GraphEdge[] = [
    ['0', '3', 5],
    ['0', '5', 9],
    ['1', '2', 7],
    ['1', '4', 3],
    ['1', '5', 4],
    ['2', '3', 2],
    ['2', '4', 8],
    ['3', '4', 8],
    ['3', '5', 6],
    ['4', '5', 1],
  ].map(([from, to, weight]) => ({ from: String(from), to: String(to), weight: Number(weight) }));

  it('traces the 2024 island graph and detects DAG cycles', () => {
    const bfs2024 = runGraph({
      algorithm: 'bfs',
      vertices: vertices6,
      edges: bfs2024Edges,
      directed: false,
      sources: ['0'],
    }).at(-1)?.state as GraphState;

    const dfs2024 = runGraph({
      algorithm: 'dfs',
      vertices: vertices6,
      edges: bfs2024Edges,
      directed: false,
      sources: ['0'],
    }).at(-1)?.state as GraphState;

    expect(bfs2024.distTo).toMatchObject({ '0': 0, '1': 2, '2': 2, '3': 1, '4': 2, '5': 1 });
    expect(dfs2024.marked).toHaveLength(6);

    const topo = runGraph({
      algorithm: 'topological',
      vertices: [
        { id: 'A', x: 40, y: 80 },
        { id: 'B', x: 160, y: 80 },
        { id: 'C', x: 280, y: 80 },
      ],
      edges: [
        { from: 'A', to: 'B', weight: 1 },
        { from: 'B', to: 'C', weight: 1 },
      ],
      directed: true,
    }).at(-1)?.state as GraphState;
    expect(topo.order).toEqual(['A', 'B', 'C']);

    const cycleResult = runGraph({
      algorithm: 'topological',
      vertices: [
        { id: 'A', x: 40, y: 80 },
        { id: 'B', x: 160, y: 80 },
      ],
      edges: [
        { from: 'A', to: 'B', weight: 1 },
        { from: 'B', to: 'A', weight: 1 },
      ],
      directed: true,
    }).at(-1)?.state as GraphState;
    expect(cycleResult).toMatchObject({ order: [], issue: 'cycle' });
  });

  it('solves the 2023 MST with both algorithms', () => {
    const prim2023 = runGraph({
      algorithm: 'prim',
      vertices: vertices6,
      edges: mst2023Edges,
      directed: false,
      sources: ['0'],
    }).at(-1)?.state as GraphState;

    const kruskal2023 = runGraph({
      algorithm: 'kruskal',
      vertices: vertices6,
      edges: mst2023Edges,
      directed: false,
    }).at(-1)?.state as GraphState;

    expect([prim2023.totalWeight, kruskal2023.totalWeight]).toEqual([17, 17]);
    expect([prim2023.selectedEdges.length, kruskal2023.selectedEdges.length]).toEqual([5, 5]);
  });

  it('keeps island zero distinct and reports unreachable vertices', () => {
    const twoSourceResult = runGraph({
      algorithm: 'dijkstra',
      vertices: [
        { id: 'A', x: 40, y: 40 },
        { id: 'B', x: 40, y: 120 },
        { id: '0', x: 160, y: 40 },
        { id: 'U', x: 280, y: 80 },
      ],
      edges: [{ from: 'A', to: '0', weight: 1 }],
      directed: false,
      sources: ['A', 'B'],
    }).at(-1)?.state as GraphState;

    expect(pathTo(twoSourceResult, '0')).toEqual(['A', '0']);
    expect(pathTo(twoSourceResult, 'U')).toBeNull();
  });

  it('counts return fuel by legs of the fastest route', () => {
    const fastestResult = runGraph({
      algorithm: 'dijkstra',
      vertices: [
        { id: 'A', x: 40, y: 40 },
        { id: 'B', x: 40, y: 140 },
        { id: 'X', x: 160, y: 60 },
        { id: 'Y', x: 280, y: 40 },
        { id: 'Z', x: 280, y: 140 },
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
    }).at(-1)?.state as GraphState;

    expect(pathTo(fastestResult, 'Y')).toEqual(['A', 'X', 'Y']);
    expect(
      fuelForReturnRoutes([
        ['A', 'X'],
        ['A', 'X', 'Y'],
        ['A', 'X', 'Z'],
      ]),
    ).toEqual({ X: 3, Y: 1, Z: 1 });

    const negativeEdgeResult = runGraph({
      algorithm: 'dijkstra',
      vertices: [
        { id: 'A', x: 40, y: 60 },
        { id: 'B', x: 160, y: 60 },
      ],
      edges: [{ from: 'A', to: 'B', weight: -2 }],
      directed: true,
      sources: ['A'],
    }).at(-1)?.state as GraphState;
    expect(negativeEdgeResult.issue).toBe('negative-weight');
  });
});

describe('DSA review regressions (Items 3, 4, 5, 7)', () => {
  it('generates true worst-case merge inputs for even/odd N including N=6 (34 accesses, 5 comparisons) and empty halves', () => {
    const worst6Input = makeComplexityInput('merge-2024', 6, 'worst');
    const worst6State = runLinear(worst6Input).at(-1)?.state as Extract<
      LinearState,
      { mode: 'complexity' }
    >;
    expect(worst6State).toMatchObject({ arrayAccesses: 34, comparisons: 5 });

    for (const n of [3, 4, 5, 6, 7, 8]) {
      const st = runLinear(makeComplexityInput('merge-2024', n, 'worst')).at(-1)?.state as Extract<
        LinearState,
        { mode: 'complexity' }
      >;
      expect(st.comparisons, `worst comparisons N=${n}`).toBe(n - 1);
      expect(st.arrayAccesses, `worst accesses N=${n}`).toBe(4 * n + 2 * (n - 1));
    }

    const worst2 = runLinear(makeComplexityInput('merge-2024', 2, 'worst')).at(-1)?.state as Extract<
      LinearState,
      { mode: 'complexity' }
    >;
    expect(worst2).toMatchObject({ arrayAccesses: 8, comparisons: 0 });
  });

  it('snapshots Dijkstra vertex dequeues even without relaxations so the final frame drains PQ and marks all reachable nodes', () => {
    const snapshots = runGraph({
      algorithm: 'dijkstra',
      vertices: [
        { id: 'A', x: 40, y: 80 },
        { id: 'B', x: 200, y: 40 },
        { id: 'C', x: 200, y: 120 },
      ],
      edges: [
        { from: 'A', to: 'B', weight: 2 },
        { from: 'A', to: 'C', weight: 1 },
      ],
      directed: false,
      sources: ['A'],
    });

    const last = snapshots.at(-1)?.state as GraphState;
    expect(last.marked).toEqual(['A', 'C', 'B']);
    expect(last.queue).toEqual([]);
    expect(last.distTo).toEqual({ A: 0, B: 2, C: 1 });
    expect(snapshots.some((s) => /Relax A\s*(→|->)\s*C/i.test(s.label))).toBe(true);
    expect(snapshots.some((s) => /Relax A\s*(→|->)\s*B/i.test(s.label))).toBe(true);
  });

  it('rejects Prim and Kruskal on directed graphs', () => {
    const dirVertices = [
      { id: 'A', x: 40, y: 80 },
      { id: 'B', x: 160, y: 80 },
    ];
    const dirEdges = [{ from: 'A', to: 'B', weight: 3 }];

    const primDir = runGraph({
      algorithm: 'prim',
      vertices: dirVertices,
      edges: dirEdges,
      directed: true,
    }).at(-1)?.state as GraphState;
    const kruskalDir = runGraph({
      algorithm: 'kruskal',
      vertices: dirVertices,
      edges: dirEdges,
      directed: true,
    }).at(-1)?.state as GraphState;

    expect(primDir.issue).toBe('invalid-graph');
    expect(kruskalDir.issue).toBe('invalid-graph');
  });

  it('validates max-heap before insert/delMax and bounds extreme Hash Table sizes cleanly', () => {
    const invalidInsert = runSortHeap({
      mode: 'heap',
      action: 'insert',
      keys: [1, 9, 8],
      key: 10,
    });
    expect(invalidInsert).toHaveLength(1);
    expect(invalidInsert[0].label).toMatch(/Max-Heap|Heapify/i);
    expect((invalidInsert[0].state as Extract<SortHeapState, { mode: 'heap' }>).heap).toEqual([
      null,
      1,
      9,
      8,
    ]);

    const hugeHash = runTreeHash({
      mode: 'hash',
      size: 4294967296,
      keys: [1],
      lookupKeys: [],
    });
    expect(hugeHash).toHaveLength(1);
    expect(hugeHash[0].state).toEqual({ mode: 'hash', chains: [], slots: [], events: [] });
  });
});
