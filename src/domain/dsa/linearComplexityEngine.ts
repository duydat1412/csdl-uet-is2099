import {
  ComplexityAlgorithm,
  DsaRun,
  DsaSnapshot,
  LinearInput,
  LinearState,
} from './types';

function runStackQueue(
  operations: Extract<LinearInput, { mode: 'stack-queue' }>['operations'],
): DsaRun<LinearState> {
  const stack: number[] = [];
  const queue: number[] = [];
  const steps: DsaSnapshot<LinearState>[] = [
    {
      stepIndex: 0,
      label: 'Khởi tạo Stack và Queue rỗng',
      state: { mode: 'stack-queue', stack: [], queue: [], returned: null },
    },
  ];

  const pushSnap = (label: string, returned: number | boolean | null) => {
    steps.push({
      stepIndex: steps.length,
      label,
      state: {
        mode: 'stack-queue',
        stack: [...stack],
        queue: [...queue],
        returned,
      },
    });
  };

  for (const op of operations) {
    switch (op.kind) {
      case 'push':
        stack.push(op.value);
        pushSnap(`push(${op.value})`, null);
        break;
      case 'pop': {
        const val = stack.length > 0 ? stack.pop()! : null;
        pushSnap(`pop() → ${val === null ? 'rỗng (null)' : val}`, val);
        break;
      }
      case 'enqueue':
        queue.push(op.value);
        pushSnap(`enqueue(${op.value})`, null);
        break;
      case 'dequeue': {
        const val = queue.length > 0 ? queue.shift()! : null;
        pushSnap(`dequeue() → ${val === null ? 'rỗng (null)' : val}`, val);
        break;
      }
      case 'isEmpty': {
        const empty = (op.structure === 'stack' ? stack : queue).length === 0;
        pushSnap(`${op.structure}.isEmpty() → ${empty}`, empty);
        break;
      }
      case 'reverseQueue': {
        const auxStack: number[] = [];
        while (queue.length > 0) {
          const v = queue.shift()!;
          auxStack.push(v);
          steps.push({
            stepIndex: steps.length,
            label: `reverseQueue: s.push(q.dequeue()) → chuyển ${v} sang Stack`,
            state: {
              mode: 'stack-queue',
              stack: [...auxStack],
              queue: [...queue],
              returned: v,
            },
          });
        }
        while (auxStack.length > 0) {
          const v = auxStack.pop()!;
          queue.push(v);
          steps.push({
            stepIndex: steps.length,
            label: `reverseQueue: q.enqueue(s.pop()) → trả ${v} về Queue`,
            state: {
              mode: 'stack-queue',
              stack: [...auxStack],
              queue: [...queue],
              returned: v,
            },
          });
        }
        break;
      }
    }
  }

  return steps;
}

function runComplexity(
  input: Extract<LinearInput, { mode: 'complexity' }>,
): DsaRun<LinearState> {
  const { algorithm, values, key = 0 } = input;
  const arr = [...values];
  let arrayAccesses = 0;
  let comparisons = 0;
  let foundIndex: number | null = null;

  const steps: DsaSnapshot<LinearState>[] = [
    {
      stepIndex: 0,
      label: `Khởi tạo dữ liệu (${arr.length} phần tử)`,
      state: {
        mode: 'complexity',
        values: [...arr],
        arrayAccesses: 0,
        comparisons: 0,
        foundIndex: null,
      },
    },
  ];

  const record = (label: string) => {
    steps.push({
      stepIndex: steps.length,
      label,
      state: {
        mode: 'complexity',
        values: [...arr],
        arrayAccesses,
        comparisons,
        foundIndex,
      },
    });
  };

  if (algorithm === 'merge-2024') {
    const n = arr.length;
    if (n > 0) {
      const lo = 0;
      const mid = Math.floor(n / 2);
      const hi = n - 1;
      const aux = new Array<number>(n);

      for (let k = lo; k <= hi; k++) {
        aux[k] = arr[k];
        arrayAccesses += 2;
      }
      record(`Sao chép a[0..${hi}] sang aux (${arrayAccesses} truy nhập)`);

      let i = lo;
      let j = mid + 1;
      for (let k = lo; k <= hi; k++) {
        if (i > mid) {
          arr[k] = aux[j++];
          arrayAccesses += 2;
          record(`k=${k}: nửa trái hết, chép aux[j]`);
        } else if (j > hi) {
          arr[k] = aux[i++];
          arrayAccesses += 2;
          record(`k=${k}: nửa phải hết, chép aux[i]`);
        } else {
          comparisons += 1;
          arrayAccesses += 2;
          if (aux[j] < aux[i]) {
            arr[k] = aux[j++];
            arrayAccesses += 2;
            record(`k=${k}: aux[j] < aux[i] ⇒ lấy nửa phải`);
          } else {
            arr[k] = aux[i++];
            arrayAccesses += 2;
            record(`k=${k}: aux[i] ≤ aux[j] ⇒ lấy nửa trái`);
          }
        }
      }
    }
    return steps;
  }

  if (algorithm === 'sink-2022') {
    const n = arr.length;
    const heap = [0, ...arr];
    let k = 1;
    while (2 * k <= n) {
      let j = 2 * k;
      if (j < n) {
        comparisons += 1;
        arrayAccesses += 2;
        if (heap[j] < heap[j + 1]) {
          j += 1;
        }
      }
      comparisons += 1;
      arrayAccesses += 2;
      if (heap[k] >= heap[j]) {
        record(`k=${k}: a[${k}] ≥ a[${j}] ⇒ dừng vòng lặp sink`);
        break;
      }
      const temp = heap[k];
      heap[k] = heap[j];
      heap[j] = temp;
      arrayAccesses += 4;
      for (let idx = 1; idx <= n; idx++) arr[idx - 1] = heap[idx];
      record(`k=${k}: đổi chỗ a[${k}] ↔ a[${j}] (+4 truy nhập swap)`);
      k = j;
    }
    return steps;
  }

  // Binary Search ('binary' standard vs 'binary-2023' faulty branch from UET 2023 Q1)
  foundIndex = -1;
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const midVal = arr[mid];
    arrayAccesses += 1;
    comparisons += 1;
    const cmp = Math.sign(key - midVal);

    if (algorithm === 'binary-2023') {
      if (cmp < 1) {
        hi = mid - 1;
        record(`mid=${mid} (a[mid]=${midVal}): cmp=${cmp} < 1 ⇒ hi=${hi}`);
      } else if (cmp > 1) {
        lo = mid + 1;
        record(`mid=${mid} (a[mid]=${midVal}): cmp=${cmp} > 1 ⇒ lo=${lo}`);
      } else {
        foundIndex = mid;
        record(`mid=${mid} (a[mid]=${midVal}): rơi nhánh else ⇒ trả về ${mid}`);
        break;
      }
    } else {
      if (cmp < 0) {
        hi = mid - 1;
        record(`mid=${mid} (a[mid]=${midVal}): key < a[mid] ⇒ hi=${hi}`);
      } else if (cmp > 0) {
        lo = mid + 1;
        record(`mid=${mid} (a[mid]=${midVal}): key > a[mid] ⇒ lo=${lo}`);
      } else {
        foundIndex = mid;
        record(`mid=${mid} (a[mid]=${midVal}): tìm thấy tại vị trí ${mid}`);
        break;
      }
    }
  }
  return steps;
}

function runUnionFind(
  input: Extract<LinearInput, { mode: 'union-find' }>,
): DsaRun<LinearState> {
  const size = Math.max(0, Math.floor(input.size));
  const id = Array.from({ length: size }, (_, i) => i);
  const sizes =
    input.variant === 'weighted-compressed' ? Array.from({ length: size }, () => 1) : undefined;

  const makeState = (): LinearState =>
    sizes ? { mode: 'union-find', id: [...id], sizes: [...sizes] } : { mode: 'union-find', id: [...id] };

  const steps: DsaSnapshot<LinearState>[] = [
    { stepIndex: 0, label: `Khởi tạo ${size} phần tử rời nhau`, state: makeState() },
  ];

  const findRoot = (x: number): number => {
    if (input.variant === 'quick-find') return id[x];
    if (input.variant === 'quick-union') {
      let cur = x;
      while (cur !== id[cur]) cur = id[cur];
      return cur;
    }
    // Two-pass path compression for weighted-compressed
    let root = x;
    while (root !== id[root]) root = id[root];
    let cur = x;
    while (cur !== root) {
      const nxt = id[cur];
      id[cur] = root;
      cur = nxt;
    }
    return root;
  };

  for (const [p, q] of input.pairs) {
    if (p < 0 || q < 0 || p >= size || q >= size) continue;
    const rootP = findRoot(p);
    const rootQ = findRoot(q);
    if (rootP === rootQ) {
      steps.push({
        stepIndex: steps.length,
        label: `union(${p}, ${q}): đã cùng gốc ${rootP} (nén đường đi)`,
        state: makeState(),
      });
      continue;
    }

    if (input.variant === 'quick-find') {
      for (let i = 0; i < size; i++) {
        if (id[i] === rootP) id[i] = rootQ;
      }
    } else if (input.variant === 'quick-union') {
      id[rootP] = rootQ;
    } else if (sizes) {
      if (sizes[rootP] >= sizes[rootQ]) {
        id[rootQ] = rootP;
        sizes[rootP] += sizes[rootQ];
      } else {
        id[rootP] = rootQ;
        sizes[rootQ] += sizes[rootP];
      }
    }

    steps.push({
      stepIndex: steps.length,
      label: `union(${p}, ${q}) thành công`,
      state: makeState(),
    });
  }

  return steps;
}

export function runLinear(input: LinearInput): DsaRun<LinearState> {
  if (input.mode === 'stack-queue') return runStackQueue(input.operations);
  if (input.mode === 'complexity') return runComplexity(input);
  return runUnionFind(input);
}

export function makeComplexityInput(
  algorithm: ComplexityAlgorithm,
  n: number,
  scenario: 'best' | 'worst',
): LinearInput {
  const safeN = Math.max(0, Math.floor(n));
  if (safeN === 0) {
    return { mode: 'complexity', algorithm, values: [], key: 0 };
  }

  if (algorithm === 'merge-2024') {
    const mid = Math.floor(safeN / 2);
    const leftCount = Math.min(safeN, mid + 1);
    const rightCount = safeN - leftCount;
    if (rightCount <= 0) {
      return {
        mode: 'complexity',
        algorithm,
        values: Array.from({ length: safeN }, (_, i) => i + 1),
      };
    }
    if (scenario === 'best') {
      const left = Array.from({ length: leftCount }, (_, i) => rightCount + i + 1);
      const right = Array.from({ length: rightCount }, (_, i) => i + 1);
      return { mode: 'complexity', algorithm, values: [...left, ...right] };
    }
    // Worst-case keeps the two largest keys at the ends of the two halves
    // (safeN at aux[mid], safeN - 1 at aux[hi]) so neither half exhausts early -> N - 1 comparisons.
    const left = [...Array.from({ length: leftCount - 1 }, (_, i) => i + 1), safeN];
    const right = Array.from({ length: rightCount }, (_, i) => leftCount + i);
    return { mode: 'complexity', algorithm, values: [...left, ...right] };
  }

  if (algorithm === 'sink-2022') {
    if (scenario === 'best') {
      const heapDesc = Array.from({ length: safeN }, (_, i) => safeN - i);
      return { mode: 'complexity', algorithm, values: heapDesc };
    }
    const worst = Array.from({ length: safeN }, (_, i) => (i === 0 ? 1 : safeN - i + 1));
    return { mode: 'complexity', algorithm, values: worst };
  }

  const sorted = Array.from({ length: safeN }, (_, i) => i * 2 + 1);
  const midVal = sorted[Math.floor((safeN - 1) / 2)];
  if (algorithm === 'binary-2023') {
    return {
      mode: 'complexity',
      algorithm,
      values: sorted,
      key: scenario === 'best' ? midVal + 1 : sorted[0] - 1,
    };
  }
  return {
    mode: 'complexity',
    algorithm,
    values: sorted,
    key: scenario === 'best' ? midVal : sorted[safeN - 1] + 2,
  };
}
