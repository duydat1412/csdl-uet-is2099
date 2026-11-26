import {
  DsaRun,
  DsaSnapshot,
  HashEvent,
  TreeHashInput,
  TreeHashState,
  TreeNode,
} from './types';

function compareKeys(a: number | string, b: number | string): number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  const sa = String(a);
  const sb = String(b);
  return sa < sb ? -1 : sa > sb ? 1 : 0;
}

interface MutableTreeNode {
  key: number | string;
  left: MutableTreeNode | null;
  right: MutableTreeNode | null;
  height: number;
  color?: 'red' | 'black';
}

function freezeTree(node: MutableTreeNode | null, includeColor: boolean): TreeNode | null {
  if (!node) return null;
  return {
    key: node.key,
    left: freezeTree(node.left, includeColor),
    right: freezeTree(node.right, includeColor),
    ...(includeColor ? { color: node.color ?? 'black' } : {}),
  };
}

function traverseAndStats(root: TreeNode | null) {
  const preorder: (number | string)[] = [];
  const inorder: (number | string)[] = [];
  const postorder: (number | string)[] = [];

  const walk = (node: TreeNode | null): number => {
    if (!node) return 0;
    preorder.push(node.key);
    const lh = walk(node.left);
    inorder.push(node.key);
    const rh = walk(node.right);
    postorder.push(node.key);
    return 1 + Math.max(lh, rh);
  };

  const maxComparisons = walk(root);
  return { preorder, inorder, postorder, maxComparisons };
}

function nodeHeight(node: MutableTreeNode | null): number {
  return node ? node.height : 0;
}

function updateHeight(node: MutableTreeNode) {
  node.height = 1 + Math.max(nodeHeight(node.left), nodeHeight(node.right));
}

function isRed(node: MutableTreeNode | null): boolean {
  return Boolean(node && node.color === 'red');
}

function rotateAvlRight(y: MutableTreeNode): MutableTreeNode {
  const x = y.left!;
  y.left = x.right;
  x.right = y;
  updateHeight(y);
  updateHeight(x);
  return x;
}

function rotateAvlLeft(x: MutableTreeNode): MutableTreeNode {
  const y = x.right!;
  x.right = y.left;
  y.left = x;
  updateHeight(x);
  updateHeight(y);
  return y;
}

function rotateLlrbLeft(h: MutableTreeNode): MutableTreeNode {
  const x = h.right!;
  h.right = x.left;
  x.left = h;
  x.color = h.color;
  h.color = 'red';
  return x;
}

function rotateLlrbRight(h: MutableTreeNode): MutableTreeNode {
  const x = h.left!;
  h.left = x.right;
  x.right = h;
  x.color = h.color;
  h.color = 'red';
  return x;
}

function flipLlrbColors(h: MutableTreeNode) {
  h.color = 'red';
  if (h.left) h.left.color = 'black';
  if (h.right) h.right.color = 'black';
}

function runTree(input: Extract<TreeHashInput, { mode: 'bst' | 'avl' | 'llrb' }>): DsaRun<TreeHashState> {
  const holder: { root: MutableTreeNode | null } = { root: null };
  const snapshots: DsaSnapshot<TreeHashState>[] = [];
  const includeColor = input.mode === 'llrb';

  const record = (
    label: string,
    event: Extract<TreeHashState, { mode: 'bst' | 'avl' | 'llrb' }>['event'],
  ) => {
    const frozen = freezeTree(holder.root, includeColor);
    const stats = traverseAndStats(frozen);
    snapshots.push({
      stepIndex: snapshots.length,
      label,
      state: {
        mode: input.mode,
        root: frozen,
        ...stats,
        event,
      },
    });
  };

  record('Cây rỗng ban đầu', 'initial');

  if (input.mode === 'bst') {
    const insertBst = (node: MutableTreeNode | null, key: number | string): MutableTreeNode => {
      if (!node) {
        return { key, left: null, right: null, height: 1 };
      }
      const cmp = compareKeys(key, node.key);
      if (cmp < 0) node.left = insertBst(node.left, key);
      else if (cmp > 0) node.right = insertBst(node.right, key);
      return node;
    };

    const deleteMin = (node: MutableTreeNode): MutableTreeNode | null => {
      if (!node.left) return node.right;
      node.left = deleteMin(node.left);
      return node;
    };

    const minNode = (node: MutableTreeNode): MutableTreeNode => {
      let cur = node;
      while (cur.left) cur = cur.left;
      return cur;
    };

    const deleteBst = (node: MutableTreeNode | null, key: number | string): MutableTreeNode | null => {
      if (!node) return null;
      const cmp = compareKeys(key, node.key);
      if (cmp < 0) node.left = deleteBst(node.left, key);
      else if (cmp > 0) node.right = deleteBst(node.right, key);
      else {
        if (!node.right) return node.left;
        if (!node.left) return node.right;
        const successor = minNode(node.right);
        const replacement: MutableTreeNode = {
          key: successor.key,
          left: node.left,
          right: deleteMin(node.right),
          height: 1,
        };
        return replacement;
      }
      return node;
    };

    for (const key of input.keys) {
      holder.root = insertBst(holder.root, key);
      record(`Chèn ${String(key)} vào BST`, 'insert');
    }

    if (input.deleteKey !== undefined) {
      holder.root = deleteBst(holder.root, input.deleteKey);
      record(`Xóa khóa ${String(input.deleteKey)} theo quy tắc Hibbard`, 'delete');
    }
    return snapshots;
  }

  if (input.mode === 'avl') {
    const insertAvl = (
      node: MutableTreeNode | null,
      key: number | string,
      attach: (next: MutableTreeNode) => void,
    ) => {
      if (!node) {
        const created: MutableTreeNode = { key, left: null, right: null, height: 1 };
        attach(created);
        record(`Chèn ${String(key)} vào AVL`, 'insert');
        return;
      }

      const cmp = compareKeys(key, node.key);
      if (cmp < 0) {
        insertAvl(node.left, key, (c) => {
          node.left = c;
        });
      } else if (cmp > 0) {
        insertAvl(node.right, key, (c) => {
          node.right = c;
        });
      } else {
        return;
      }

      updateHeight(node);
      const balance = nodeHeight(node.left) - nodeHeight(node.right);

      if (balance > 1 && node.left) {
        const leftBalance = nodeHeight(node.left.left) - nodeHeight(node.left.right);
        if (leftBalance < 0) {
          node.left = rotateAvlLeft(node.left);
          record(`LR tại ${String(node.key)}: xoay trái con ${String(node.left.key)}`, 'rotate-left');
        }
        const rotated = rotateAvlRight(node);
        attach(rotated);
        record(`Xoay phải tại ${String(node.key)}`, 'rotate-right');
      } else if (balance < -1 && node.right) {
        const rightBalance = nodeHeight(node.right.left) - nodeHeight(node.right.right);
        if (rightBalance > 0) {
          node.right = rotateAvlRight(node.right);
          record(`RL tại ${String(node.key)}: xoay phải con ${String(node.right.key)}`, 'rotate-right');
        }
        const rotated = rotateAvlLeft(node);
        attach(rotated);
        record(`Xoay trái tại ${String(node.key)}`, 'rotate-left');
      }
    };

    for (const key of input.keys) {
      insertAvl(holder.root, key, (next) => {
        holder.root = next;
      });
    }
    return snapshots;
  }

  // Left-Leaning Red-Black Tree (LLRB)
  const insertLlrb = (
    node: MutableTreeNode | null,
    key: number | string,
    attach: (next: MutableTreeNode) => void,
  ) => {
    if (!node) {
      const created: MutableTreeNode = {
        key,
        left: null,
        right: null,
        height: 1,
        color: 'red',
      };
      attach(created);
      return;
    }

    const cmp = compareKeys(key, node.key);
    if (cmp < 0) {
      insertLlrb(node.left, key, (c) => {
        node.left = c;
      });
    } else if (cmp > 0) {
      insertLlrb(node.right, key, (c) => {
        node.right = c;
      });
    } else {
      return;
    }

    let h = node;
    if (isRed(h.right) && !isRed(h.left)) {
      h = rotateLlrbLeft(h);
      attach(h);
      record(`LLRB xoay trái để bỏ cạnh đỏ phải tại ${String(h.key)}`, 'rotate-left');
    }
    if (isRed(h.left) && isRed(h.left?.left ?? null)) {
      h = rotateLlrbRight(h);
      attach(h);
      record(`LLRB xoay phải vì hai cạnh đỏ trái liên tiếp tại ${String(h.key)}`, 'rotate-right');
    }
    if (isRed(h.left) && isRed(h.right)) {
      flipLlrbColors(h);
      attach(h);
      if (h === holder.root) {
        h.color = 'black';
      }
      record(`LLRB đảo màu tại nút ${String(h.key)}`, 'flip-colors');
    }
  };

  for (const key of input.keys) {
    insertLlrb(holder.root, key, (next) => {
      holder.root = next;
    });
    if (holder.root) {
      holder.root.color = 'black';
    }
    record(`Hoàn tất chèn ${String(key)} (gốc luôn đen)`, 'insert');
  }
  return snapshots;
}

export const MAX_HASH_TABLE_SIZE = 64;

function runHash(input: Extract<TreeHashInput, { mode: 'hash' }>): DsaRun<TreeHashState> {
  const { size, keys, lookupKeys } = input;
  const snapshots: DsaSnapshot<TreeHashState>[] = [];

  if (!Number.isSafeInteger(size) || size <= 0 || size > MAX_HASH_TABLE_SIZE) {
    snapshots.push({
      stepIndex: 0,
      label:
        Number.isFinite(size) && size > MAX_HASH_TABLE_SIZE
          ? `Kích thước bảng băm M phải nằm trong khoảng 1..${MAX_HASH_TABLE_SIZE} để hiển thị an toàn`
          : `Kích thước bảng băm M phải là số nguyên dương từ 1 đến ${MAX_HASH_TABLE_SIZE}`,
      state: { mode: 'hash', chains: [], slots: [], events: [] },
    });
    return snapshots;
  }

  const chains: number[][] = Array.from({ length: size }, () => []);
  const slots: (number | null)[] = Array(size).fill(null);
  const events: HashEvent[] = [];

  const hash = (key: number) => ((key % size) + size) % size;

  const record = (label: string) => {
    snapshots.push({
      stepIndex: snapshots.length,
      label,
      state: {
        mode: 'hash',
        chains: chains.map((c) => [...c]),
        slots: [...slots],
        events: [...events],
      },
    });
  };

  record(`Bảng băm rỗng M = ${size}`);

  for (const key of keys) {
    const h = hash(key);
    // Separate Chaining inserts at the head of bucket h (1 probe).
    chains[h].unshift(key);
    events.push({
      operation: 'insert',
      method: 'chaining',
      status: 'inserted',
      key,
      probes: 1,
    });

    // Linear Probing
    let probingProbes = size;
    let probingStatus: HashEvent['status'] = 'full';
    for (let step = 0; step < size; step += 1) {
      const idx = (h + step) % size;
      if (slots[idx] === key) {
        probingProbes = step + 1;
        probingStatus = 'found';
        break;
      }
      if (slots[idx] === null) {
        slots[idx] = key;
        probingProbes = step + 1;
        probingStatus = 'inserted';
        break;
      }
    }
    events.push({
      operation: 'insert',
      method: 'probing',
      status: probingStatus,
      key,
      probes: probingProbes,
    });

    record(
      `Chèn ${key} (h = ${h}): Chaining thêm đầu bucket ${h}, Probing = ${probingStatus} (${probingProbes} lần dò)`,
    );
  }

  for (const key of lookupKeys) {
    const h = hash(key);
    const bucket = chains[h];
    const idxInBucket = bucket.indexOf(key);
    const chainFound = idxInBucket >= 0;
    const chainProbes = chainFound ? idxInBucket + 1 : bucket.length;
    events.push({
      operation: 'lookup',
      method: 'chaining',
      status: chainFound ? 'found' : 'missing',
      key,
      probes: chainProbes,
    });

    let probeCount = size;
    let probeStatus: HashEvent['status'] = 'missing';
    for (let step = 0; step < size; step += 1) {
      const idx = (h + step) % size;
      if (slots[idx] === null) {
        probeCount = step + 1;
        probeStatus = 'missing';
        break;
      }
      if (slots[idx] === key) {
        probeCount = step + 1;
        probeStatus = 'found';
        break;
      }
    }
    events.push({
      operation: 'lookup',
      method: 'probing',
      status: probeStatus,
      key,
      probes: probeCount,
    });

    record(
      `Tìm ${key} (h = ${h}): Chaining ${chainFound ? 'thấy' : 'không thấy'} (${chainProbes} khóa), Probing ${probeStatus} (${probeCount} ô)`,
    );
  }

  return snapshots;
}

export function runTreeHash(input: TreeHashInput): DsaRun<TreeHashState> {
  if (input.mode === 'hash') {
    return runHash(input);
  }
  return runTree(input);
}
