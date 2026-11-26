export type DsaSnapshot<T> = Readonly<{
  stepIndex: number;
  label: string;
  state: T;
}>;

export type DsaRun<T> = readonly DsaSnapshot<T>[];

export type LinearOperation =
  | Readonly<{ kind: 'push'; value: number }>
  | Readonly<{ kind: 'pop' }>
  | Readonly<{ kind: 'enqueue'; value: number }>
  | Readonly<{ kind: 'dequeue' }>
  | Readonly<{ kind: 'isEmpty'; structure: 'stack' | 'queue' }>
  | Readonly<{ kind: 'reverseQueue' }>;

export type ComplexityAlgorithm = 'sink-2022' | 'binary' | 'binary-2023' | 'merge-2024';

export type LinearInput =
  | Readonly<{
      mode: 'stack-queue';
      operations: readonly LinearOperation[];
    }>
  | Readonly<{
      mode: 'complexity';
      algorithm: ComplexityAlgorithm;
      values: readonly number[];
      key?: number;
    }>
  | Readonly<{
      mode: 'union-find';
      variant: 'quick-find' | 'quick-union' | 'weighted-compressed';
      size: number;
      pairs: readonly (readonly [number, number])[];
    }>;

export type LinearState =
  | Readonly<{
      mode: 'stack-queue';
      stack: readonly number[];
      queue: readonly number[];
      returned: number | boolean | null;
    }>
  | Readonly<{
      mode: 'complexity';
      values: readonly number[];
      arrayAccesses: number;
      comparisons: number;
      foundIndex: number | null;
    }>
  | Readonly<{
      mode: 'union-find';
      id: readonly number[];
      sizes?: readonly number[];
    }>;

export type SortItem = Readonly<{
  id: string;
  primary: number;
  secondary: string;
}>;

export type SortHeapInput =
  | Readonly<{
      mode: 'sort';
      algorithm: 'insertion' | 'merge' | 'quick';
      entries: readonly SortItem[];
      seed: number;
    }>
  | Readonly<{
      mode: 'select';
      entries: readonly SortItem[];
      rank: number;
      seed: number;
    }>
  | Readonly<{
      mode: 'heap';
      action: 'insert' | 'delMax' | 'heapify';
      keys: readonly (number | string)[];
      key?: number | string;
    }>;

export type SortHeapState =
  | Readonly<{
      mode: 'sort' | 'select';
      entries: readonly SortItem[];
      selected: SortItem | null;
    }>
  | Readonly<{
      mode: 'heap';
      heap: readonly (number | string | null)[];
      removed: number | string | null;
    }>;

export type TreeNode = Readonly<{
  key: number | string;
  left: TreeNode | null;
  right: TreeNode | null;
  color?: 'red' | 'black';
}>;

export type TreeHashInput =
  | Readonly<{
      mode: 'bst' | 'avl' | 'llrb';
      keys: readonly (number | string)[];
      deleteKey?: number | string;
    }>
  | Readonly<{
      mode: 'hash';
      size: number;
      keys: readonly number[];
      lookupKeys: readonly number[];
    }>;

export type HashEvent = Readonly<{
  operation: 'insert' | 'lookup';
  method: 'chaining' | 'probing';
  status: 'inserted' | 'found' | 'missing' | 'full';
  key: number;
  probes: number;
}>;

export type TreeHashState =
  | Readonly<{
      mode: 'bst' | 'avl' | 'llrb';
      root: TreeNode | null;
      preorder: readonly (number | string)[];
      inorder: readonly (number | string)[];
      postorder: readonly (number | string)[];
      maxComparisons: number;
      event: 'initial' | 'insert' | 'delete' | 'rotate-left' | 'rotate-right' | 'flip-colors';
    }>
  | Readonly<{
      mode: 'hash';
      chains: readonly (readonly number[])[];
      slots: readonly (number | null)[];
      events: readonly HashEvent[];
    }>;

export type GraphVertex = Readonly<{
  id: string;
  x: number;
  y: number;
}>;

export type GraphEdge = Readonly<{
  from: string;
  to: string;
  weight: number;
}>;

export type GraphInput = Readonly<{
  algorithm: 'bfs' | 'dfs' | 'topological' | 'prim' | 'kruskal' | 'dijkstra';
  vertices: readonly GraphVertex[];
  edges: readonly GraphEdge[];
  directed: boolean;
  sources?: readonly string[];
}>;

export type GraphState = Readonly<{
  marked: readonly string[];
  edgeTo: Readonly<Record<string, string | null>>;
  distTo: Readonly<Record<string, number | null>>;
  postorder: readonly string[];
  order: readonly string[];
  queue: readonly { vertex: string; priority: number }[];
  pendingEdges: readonly GraphEdge[];
  selectedEdges: readonly GraphEdge[];
  components: Readonly<Record<string, string>>;
  totalWeight: number;
  issue: 'cycle' | 'negative-weight' | 'invalid-graph' | null;
}>;

export interface DsaInputByKind {
  'dsa-linear': LinearInput;
  'dsa-sort-heap': SortHeapInput;
  'dsa-tree-hash': TreeHashInput;
  'dsa-graph': GraphInput;
}

export type DsaWorkbenchKind = keyof DsaInputByKind;

export type DsaPreset = {
  [K in DsaWorkbenchKind]: { kind: K; input: DsaInputByKind[K] };
}[DsaWorkbenchKind];
