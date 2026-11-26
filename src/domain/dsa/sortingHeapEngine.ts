import { DsaRun, DsaSnapshot, SortHeapInput, SortHeapState, SortItem } from './types';

function createRng(seed: number) {
  let state = (Math.trunc(seed) || 1) >>> 0;
  return (bound: number): number => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return bound <= 1 ? 0 : state % bound;
  };
}

function compareHeapKey(a: number | string, b: number | string): number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  return String(a).localeCompare(String(b));
}

function runSort(
  algorithm: 'insertion' | 'merge' | 'quick',
  initialEntries: readonly SortItem[],
  seed: number,
): DsaRun<SortHeapState> {
  const arr = initialEntries.map((item) => ({ ...item }));
  const snapshots: DsaSnapshot<SortHeapState>[] = [];
  const record = (label: string, selected: SortItem | null = null) => {
    snapshots.push({
      stepIndex: snapshots.length,
      label,
      state: {
        mode: 'sort',
        entries: arr.map((item) => ({ ...item })),
        selected,
      },
    });
  };

  record('Trạng thái ban đầu');

  if (arr.length <= 1) {
    return snapshots;
  }

  if (algorithm === 'insertion') {
    for (let i = 1; i < arr.length; i += 1) {
      const current = arr[i];
      let j = i - 1;
      let shifted = false;
      while (j >= 0 && arr[j].primary > current.primary) {
        arr[j + 1] = arr[j];
        j -= 1;
        shifted = true;
      }
      arr[j + 1] = current;
      record(
        shifted
          ? `Chèn ${current.id} (${current.primary}) vào vị trí ${j + 1}`
          : `Giữ nguyên ${current.id} (${current.primary}) tại vị trí ${i}`,
      );
    }
    return snapshots;
  }

  if (algorithm === 'merge') {
    const aux: SortItem[] = [...arr];
    const merge = (lo: number, mid: number, hi: number) => {
      for (let k = lo; k <= hi; k += 1) {
        aux[k] = arr[k];
      }
      let i = lo;
      let j = mid + 1;
      for (let k = lo; k <= hi; k += 1) {
        if (i > mid) {
          arr[k] = aux[j];
          j += 1;
        } else if (j > hi) {
          arr[k] = aux[i];
          i += 1;
        } else if (aux[i].primary <= aux[j].primary) {
          arr[k] = aux[i];
          i += 1;
        } else {
          arr[k] = aux[j];
          j += 1;
        }
      }
      record(`Trộn ổn định đoạn [${lo}..${mid}] và [${mid + 1}..${hi}]`);
    };

    const sort = (lo: number, hi: number) => {
      if (hi <= lo) return;
      const mid = lo + Math.floor((hi - lo) / 2);
      sort(lo, mid);
      sort(mid + 1, hi);
      merge(lo, mid, hi);
    };

    sort(0, arr.length - 1);
    return snapshots;
  }

  // Hoare Quicksort with seed-driven Knuth shuffle
  const nextInt = createRng(seed);
  for (let i = 0; i < arr.length; i += 1) {
    const r = i + nextInt(arr.length - i);
    const temp = arr[i];
    arr[i] = arr[r];
    arr[r] = temp;
  }
  record(`Xáo trộn ngẫu nhiên (seed ${seed}) trước khi phân hoạch Hoare`);

  const partitionHoare = (lo: number, hi: number): number => {
    let i = lo;
    let j = hi + 1;
    const pivot = arr[lo].primary;
    while (true) {
      while (arr[++i]?.primary < pivot) {
        if (i === hi) break;
      }
      while (pivot < arr[--j]?.primary) {
        if (j === lo) break;
      }
      if (i >= j) break;
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    const tmp = arr[lo];
    arr[lo] = arr[j];
    arr[j] = tmp;
    record(`Phân hoạch [${lo}..${hi}] quanh pivot ${pivot} -> vị trí ${j}`);
    return j;
  };

  const quick = (lo: number, hi: number) => {
    if (hi <= lo) return;
    const j = partitionHoare(lo, hi);
    quick(lo, j - 1);
    quick(j + 1, hi);
  };

  quick(0, arr.length - 1);
  return snapshots;
}

function runSelect(
  initialEntries: readonly SortItem[],
  rank: number,
  seed: number,
): DsaRun<SortHeapState> {
  const arr = initialEntries.map((item) => ({ ...item }));
  const snapshots: DsaSnapshot<SortHeapState>[] = [];
  const record = (label: string, selected: SortItem | null = null) => {
    snapshots.push({
      stepIndex: snapshots.length,
      label,
      state: {
        mode: 'select',
        entries: arr.map((item) => ({ ...item })),
        selected,
      },
    });
  };

  record('Trạng thái ban đầu');

  if (!Number.isInteger(rank) || rank < 1 || rank > arr.length) {
    return snapshots;
  }

  const targetIndex = rank - 1;
  const nextInt = createRng(seed);
  let lo = 0;
  let hi = arr.length - 1;

  while (lo <= hi) {
    if (lo === hi) {
      record(`Chốt phần tử hạng ${rank}: ${arr[lo].id} (${arr[lo].primary})`, { ...arr[lo] });
      return snapshots;
    }

    const pivotChoice = lo + nextInt(hi - lo + 1);
    const swapInit = arr[lo];
    arr[lo] = arr[pivotChoice];
    arr[pivotChoice] = swapInit;

    const pivotValue = arr[lo].primary;
    let lt = lo;
    let i = lo + 1;
    let gt = hi;

    // Three-way descending partition: [lo..lt-1] > pivot, [lt..gt] == pivot, [gt+1..hi] < pivot
    while (i <= gt) {
      if (arr[i].primary > pivotValue) {
        const tmp = arr[lt];
        arr[lt] = arr[i];
        arr[i] = tmp;
        lt += 1;
        i += 1;
      } else if (arr[i].primary < pivotValue) {
        const tmp = arr[i];
        arr[i] = arr[gt];
        arr[gt] = tmp;
        gt -= 1;
      } else {
        i += 1;
      }
    }

    if (targetIndex >= lt && targetIndex <= gt) {
      const winner = { ...arr[targetIndex] };
      record(
        `Phân hoạch 3-nhánh quanh ${pivotValue}: hạng ${rank} nằm trong [${lt}..${gt}]`,
        winner,
      );
      return snapshots;
    }

    record(`Phân hoạch 3-nhánh quanh ${pivotValue} -> dải bằng [${lt}..${gt}]`, null);

    if (targetIndex < lt) {
      hi = lt - 1;
    } else {
      lo = gt + 1;
    }
  }

  return snapshots;
}

export function isValidMaxHeap(keys: readonly (number | string)[]): boolean {
  const heap: (number | string | null)[] = [null, ...keys];
  const n = keys.length;
  for (let k = 1; k <= Math.floor(n / 2); k += 1) {
    if (compareHeapKey(heap[k]!, heap[2 * k]!) < 0) return false;
    if (2 * k + 1 <= n && compareHeapKey(heap[k]!, heap[2 * k + 1]!) < 0) return false;
  }
  return true;
}

function runHeap(
  action: 'insert' | 'delMax' | 'heapify',
  keys: readonly (number | string)[],
  key?: number | string,
): DsaRun<SortHeapState> {
  const heap: (number | string | null)[] = [null, ...keys];
  let removed: number | string | null = null;
  const snapshots: DsaSnapshot<SortHeapState>[] = [];

  const record = (label: string) => {
    snapshots.push({
      stepIndex: snapshots.length,
      label,
      state: {
        mode: 'heap',
        heap: [...heap],
        removed,
      },
    });
  };

  if ((action === 'insert' || action === 'delMax') && !isValidMaxHeap(keys)) {
    record(
      'Mảng đầu vào chưa thỏa mãn bất biến Max-Heap — hãy chạy "Heapify" để dựng Max-Heap trước khi Insert/DelMax.',
    );
    return snapshots;
  }

  record('Trạng thái ban đầu (chỉ số 1..N)');

  const swap = (i: number, j: number) => {
    const tmp = heap[i];
    heap[i] = heap[j];
    heap[j] = tmp;
  };

  const sink = (start: number, n: number, context: string) => {
    let k = start;
    while (2 * k <= n) {
      let child = 2 * k;
      // Strict `<` breaks equal-child ties in favor of the left child.
      if (child < n && compareHeapKey(heap[child]!, heap[child + 1]!) < 0) {
        child += 1;
      }
      if (compareHeapKey(heap[k]!, heap[child]!) >= 0) {
        break;
      }
      swap(k, child);
      record(`${context}: hoán đổi [${k}] và [${child}]`);
      k = child;
    }
  };

  if (action === 'insert') {
    if (key === undefined) {
      return snapshots;
    }
    heap.push(key);
    let k = heap.length - 1;
    record(`Chèn khóa ${String(key)} vào cuối mảng tại chỉ số ${k}`);
    while (k > 1) {
      const parent = Math.floor(k / 2);
      if (compareHeapKey(heap[parent]!, heap[k]!) >= 0) {
        break;
      }
      swap(parent, k);
      record(`Swim: hoán đổi con [${k}] với cha [${parent}]`);
      k = parent;
    }
    return snapshots;
  }

  if (action === 'delMax') {
    const n = heap.length - 1;
    if (n <= 0) {
      return snapshots;
    }
    const maxKey = heap[1]!;
    if (n === 1) {
      heap.pop();
      removed = maxKey;
      record(`Xóa phần tử lớn nhất ${String(maxKey)} (heap trở về rỗng)`);
      return snapshots;
    }
    heap[1] = heap[n];
    heap.pop();
    removed = maxKey;
    record(`Xóa max = ${String(maxKey)}, đưa phần tử cuối ${String(heap[1])} lên gốc [1]`);
    sink(1, heap.length - 1, 'Sink từ gốc [1]');
    return snapshots;
  }

  // Bottom-up Floyd heapify from floor(N/2) down to 1
  const n = heap.length - 1;
  for (let k = Math.floor(n / 2); k >= 1; k -= 1) {
    record(`Bottom-up sink tại nút trong k = ${k} (${String(heap[k])})`);
    sink(k, n, `Sink(k=${k})`);
  }
  return snapshots;
}

export function runSortHeap(input: SortHeapInput): DsaRun<SortHeapState> {
  if (input.mode === 'sort') {
    return runSort(input.algorithm, input.entries, input.seed);
  }
  if (input.mode === 'select') {
    return runSelect(input.entries, input.rank, input.seed);
  }
  return runHeap(input.action, input.keys, input.key);
}

/**
 * Counting Sort for rounded scores in [0, 30] with precision 0.1 (buckets 0..300 tenths).
 * Rank is 1-based descending (rank = 1 returns the highest score).
 */
export function findScoreByCounting(scores: readonly number[], rank: number): number | null {
  if (!Number.isInteger(rank) || rank < 1 || rank > scores.length) {
    return null;
  }

  const counts = new Int32Array(301);
  for (const score of scores) {
    if (!Number.isFinite(score) || score < 0 || score > 30) {
      return null;
    }
    const tenths = Math.round(score * 10);
    if (Math.abs(score * 10 - tenths) > 1e-6) {
      return null;
    }
    counts[tenths] += 1;
  }

  let remaining = rank;
  for (let tenths = 300; tenths >= 0; tenths -= 1) {
    const freq = counts[tenths];
    if (freq <= 0) continue;
    if (remaining <= freq) {
      return tenths / 10;
    }
    remaining -= freq;
  }

  return null;
}
