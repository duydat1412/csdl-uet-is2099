import { DsaPreset } from '../../domain/dsa/types';

export const DSA_LINEAR_MERGE_2024: Extract<DsaPreset, { kind: 'dsa-linear' }> = {
  kind: 'dsa-linear',
  input: {
    mode: 'complexity',
    algorithm: 'merge-2024',
    values: [2, 3, 4, 1],
  },
};

export const DSA_LINEAR_SINK_2022: Extract<DsaPreset, { kind: 'dsa-linear' }> = {
  kind: 'dsa-linear',
  input: {
    mode: 'complexity',
    algorithm: 'sink-2022',
    values: [1, 8, 7],
  },
};

export const DSA_LINEAR_BINARY_2023: Extract<DsaPreset, { kind: 'dsa-linear' }> = {
  kind: 'dsa-linear',
  input: {
    mode: 'complexity',
    algorithm: 'binary-2023',
    values: [1, 3, 5],
    key: 4,
  },
};

export const DSA_LINEAR_UF_COMPRESSED: Extract<DsaPreset, { kind: 'dsa-linear' }> = {
  kind: 'dsa-linear',
  input: {
    mode: 'union-find',
    variant: 'weighted-compressed',
    size: 8,
    pairs: [
      [0, 1],
      [2, 3],
      [0, 2],
      [4, 5],
      [6, 7],
      [4, 6],
      [0, 4],
    ],
  },
};

export const DSA_LINEAR_QUEUE_2024: Extract<DsaPreset, { kind: 'dsa-linear' }> = {
  kind: 'dsa-linear',
  input: {
    mode: 'stack-queue',
    operations: [
      { kind: 'enqueue', value: 3 },
      { kind: 'dequeue' },
      { kind: 'isEmpty', structure: 'queue' },
      { kind: 'enqueue', value: 2 },
      { kind: 'enqueue', value: 1 },
      { kind: 'dequeue' },
    ],
  },
};

export const DSA_SORT_STABILITY_2024: Extract<DsaPreset, { kind: 'dsa-sort-heap' }> = {
  kind: 'dsa-sort-heap',
  input: {
    mode: 'sort',
    algorithm: 'merge',
    entries: [
      { id: 'Nhóm1-Chi', primary: 1, secondary: 'An' },
      { id: 'Nhóm2-Bình', primary: 2, secondary: 'Bình' },
      { id: 'Nhóm1-Đạt', primary: 1, secondary: 'Dũng' },
      { id: 'Nhóm2-Linh', primary: 2, secondary: 'Linh' },
    ],
    seed: 17,
  },
};

export const DSA_HEAP_INSERT_2024: Extract<DsaPreset, { kind: 'dsa-sort-heap' }> = {
  kind: 'dsa-sort-heap',
  input: {
    mode: 'heap',
    action: 'insert',
    keys: [9, 8, 7, 2, 4, 3],
    key: 10,
  },
};

export const DSA_HEAP_DELETE_2024: Extract<DsaPreset, { kind: 'dsa-sort-heap' }> = {
  kind: 'dsa-sort-heap',
  input: {
    mode: 'heap',
    action: 'delMax',
    keys: [9, 8, 7, 2, 4, 3],
  },
};

export const DSA_BST_TRAVERSAL_2022: Extract<DsaPreset, { kind: 'dsa-tree-hash' }> = {
  kind: 'dsa-tree-hash',
  input: {
    mode: 'bst',
    keys: ['C', 'B', 'A', 'F', 'G', 'H', 'D', 'E'],
  },
};

export const DSA_BST_DELETE_2023: Extract<DsaPreset, { kind: 'dsa-tree-hash' }> = {
  kind: 'dsa-tree-hash',
  input: {
    mode: 'bst',
    keys: ['M', 'B', 'D', 'C', 'A', 'S', 'H', 'P', 'E'],
    deleteKey: 'M',
  },
};

export const DSA_AVL_2024: Extract<DsaPreset, { kind: 'dsa-tree-hash' }> = {
  kind: 'dsa-tree-hash',
  input: {
    mode: 'avl',
    keys: [80, 20, 40, 30, 10, 100, 70, 90, 50],
  },
};

export const DSA_LLRB_EXAMPLE: Extract<DsaPreset, { kind: 'dsa-tree-hash' }> = {
  kind: 'dsa-tree-hash',
  input: {
    mode: 'llrb',
    keys: ['S', 'E', 'A', 'R', 'C', 'H', 'X', 'M', 'P', 'L'],
  },
};

export const DSA_HASH_2023: Extract<DsaPreset, { kind: 'dsa-tree-hash' }> = {
  kind: 'dsa-tree-hash',
  input: {
    mode: 'hash',
    size: 11,
    keys: [23, 56, 4, 88, 0, 17, 44, 12, 20, 38, 99],
    lookupKeys: [44, 15],
  },
};

export const DSA_HASH_2024: Extract<DsaPreset, { kind: 'dsa-tree-hash' }> = {
  kind: 'dsa-tree-hash',
  input: {
    mode: 'hash',
    size: 11,
    keys: [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33],
    lookupKeys: [11, 1],
  },
};

const VERTICES_6 = [
  { id: '0', x: 55, y: 115 },
  { id: '1', x: 170, y: 42 },
  { id: '2', x: 295, y: 42 },
  { id: '3', x: 170, y: 185 },
  { id: '4', x: 295, y: 185 },
  { id: '5', x: 365, y: 115 },
] as const;

export const DSA_BFS_2024: Extract<DsaPreset, { kind: 'dsa-graph' }> = {
  kind: 'dsa-graph',
  input: {
    algorithm: 'bfs',
    vertices: VERTICES_6,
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
  },
};

export const DSA_DAG_TOPO: Extract<DsaPreset, { kind: 'dsa-graph' }> = {
  kind: 'dsa-graph',
  input: {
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
  },
};

export const DSA_MST_2023: Extract<DsaPreset, { kind: 'dsa-graph' }> = {
  kind: 'dsa-graph',
  input: {
    algorithm: 'prim',
    vertices: VERTICES_6,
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
  },
};

export const DSA_FUEL_2024_STYLE: Extract<DsaPreset, { kind: 'dsa-graph' }> = {
  kind: 'dsa-graph',
  input: {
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
  },
};
