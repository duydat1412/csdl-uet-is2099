import { DsaRun, DsaSnapshot, GraphEdge, GraphInput, GraphState } from './types';

function cmpId(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function canonicalEdgeEnds(e: GraphEdge): [string, string] {
  return cmpId(e.from, e.to) <= 0 ? [e.from, e.to] : [e.to, e.from];
}

function cmpEdges(a: GraphEdge, b: GraphEdge): number {
  if (a.weight !== b.weight) return a.weight - b.weight;
  const [a1, a2] = canonicalEdgeEnds(a);
  const [b1, b2] = canonicalEdgeEnds(b);
  return cmpId(a1, b1) || cmpId(a2, b2);
}

function makeEmptyState(
  vertexIds: readonly string[],
  issue: GraphState['issue'] = null,
): GraphState {
  const edgeTo: Record<string, string | null> = {};
  const distTo: Record<string, number | null> = {};
  for (const id of vertexIds) {
    edgeTo[id] = null;
    distTo[id] = null;
  }
  return {
    marked: [],
    edgeTo,
    distTo,
    postorder: [],
    order: [],
    queue: [],
    pendingEdges: [],
    selectedEdges: [],
    components: {},
    totalWeight: 0,
    issue,
  };
}

export function runGraph(input: GraphInput): DsaRun<GraphState> {
  const vertexIds = input.vertices.map((v) => v.id);
  const vertexSet = new Set(vertexIds);
  const snapshots: DsaSnapshot<GraphState>[] = [];

  const pushInvalid = (label: string, issue: GraphState['issue']) => {
    snapshots.push({
      stepIndex: snapshots.length,
      label,
      state: makeEmptyState(vertexIds, issue),
    });
    return snapshots;
  };

  if (vertexIds.length === 0 || vertexSet.size !== vertexIds.length) {
    return pushInvalid('Đỉnh đồ thị rỗng hoặc bị trùng ID', 'invalid-graph');
  }

  for (const edge of input.edges) {
    if (!vertexSet.has(edge.from) || !vertexSet.has(edge.to) || !Number.isFinite(edge.weight)) {
      return pushInvalid(`Cạnh (${edge.from}, ${edge.to}) tham chiếu đỉnh không hợp lệ`, 'invalid-graph');
    }
  }

  const rawSources = input.sources && input.sources.length > 0 ? input.sources : [vertexIds[0]];
  for (const s of rawSources) {
    if (!vertexSet.has(s)) {
      return pushInvalid(`Đỉnh nguồn "${s}" không tồn tại trong đồ thị`, 'invalid-graph');
    }
  }
  const sources = Array.from(new Set(rawSources));

  if (input.algorithm === 'topological' && !input.directed) {
    return pushInvalid('Sắp xếp tô-pô yêu cầu đồ thị có hướng (directed)', 'invalid-graph');
  }

  if ((input.algorithm === 'prim' || input.algorithm === 'kruskal') && input.directed) {
    return pushInvalid('Thuật toán Prim/Kruskal chỉ áp dụng cho đồ thị vô hướng (undirected)', 'invalid-graph');
  }

  if (input.algorithm === 'dijkstra' && input.edges.some((e) => e.weight < 0)) {
    return pushInvalid('Dijkstra không áp dụng được khi có cạnh trọng số âm', 'negative-weight');
  }

  const adj: Record<string, { to: string; weight: number; edge: GraphEdge }[]> = {};
  for (const id of vertexIds) adj[id] = [];
  for (const edge of input.edges) {
    adj[edge.from].push({ to: edge.to, weight: edge.weight, edge });
    if (!input.directed && edge.from !== edge.to) {
      adj[edge.to].push({ to: edge.from, weight: edge.weight, edge });
    }
  }
  for (const id of vertexIds) {
    adj[id].sort((a, b) => cmpId(a.to, b.to) || a.weight - b.weight);
  }

  const edgeTo: Record<string, string | null> = {};
  const distTo: Record<string, number | null> = {};
  for (const id of vertexIds) {
    edgeTo[id] = null;
    distTo[id] = null;
  }
  const markedSet = new Set<string>();
  const postorder: string[] = [];
  let order: string[] = [];
  let queue: { vertex: string; priority: number }[] = [];
  let pendingEdges: GraphEdge[] = [];
  const selectedEdges: GraphEdge[] = [];
  const components: Record<string, string> = {};
  let totalWeight = 0;
  let issue: GraphState['issue'] = null;

  const record = (label: string) => {
    snapshots.push({
      stepIndex: snapshots.length,
      label,
      state: {
        marked: Array.from(markedSet),
        edgeTo: { ...edgeTo },
        distTo: { ...distTo },
        postorder: [...postorder],
        order: [...order],
        queue: queue.map((q) => ({ ...q })),
        pendingEdges: [...pendingEdges],
        selectedEdges: [...selectedEdges],
        components: { ...components },
        totalWeight,
        issue,
      },
    });
  };

  if (input.algorithm === 'bfs') {
    const q: string[] = [];
    for (const s of sources) {
      markedSet.add(s);
      distTo[s] = 0;
      q.push(s);
    }
    queue = q.map((v) => ({ vertex: v, priority: distTo[v] ?? 0 }));
    record(`Khởi tạo BFS từ nguồn: ${sources.join(', ')}`);

    while (q.length > 0) {
      const v = q.shift()!;
      for (const next of adj[v]) {
        if (!markedSet.has(next.to)) {
          markedSet.add(next.to);
          edgeTo[next.to] = v;
          distTo[next.to] = (distTo[v] ?? 0) + 1;
          q.push(next.to);
        }
      }
      queue = q.map((id) => ({ vertex: id, priority: distTo[id] ?? 0 }));
      record(`BFS mở rộng đỉnh ${v} (dist = ${distTo[v]})`);
    }
    return snapshots;
  }

  if (input.algorithm === 'dfs') {
    record(`Khởi tạo DFS từ nguồn: ${sources.join(', ')}`);
    const dfs = (v: string, depth: number) => {
      markedSet.add(v);
      distTo[v] = depth;
      record(`DFS thăm đỉnh ${v} (độ sâu ${depth})`);
      for (const next of adj[v]) {
        if (!markedSet.has(next.to)) {
          edgeTo[next.to] = v;
          selectedEdges.push(next.edge);
          dfs(next.to, depth + 1);
        }
      }
    };
    for (const s of sources) {
      if (!markedSet.has(s)) {
        dfs(s, 0);
      }
    }
    return snapshots;
  }

  if (input.algorithm === 'topological') {
    const sortedIds = [...sources, ...vertexIds.filter((id) => !sources.includes(id)).sort(cmpId)];
    const onStack = new Set<string>();
    let hasCycle = false;
    record('Khởi tạo DFS tìm thứ tự Tô-pô');

    const dfsTopo = (v: string) => {
      if (hasCycle) return;
      markedSet.add(v);
      onStack.add(v);
      for (const next of adj[v]) {
        if (hasCycle) return;
        if (!markedSet.has(next.to)) {
          edgeTo[next.to] = v;
          dfsTopo(next.to);
        } else if (onStack.has(next.to)) {
          hasCycle = true;
          issue = 'cycle';
          order = [];
          record(`Phát hiện chu trình có hướng qua ${v} -> ${next.to}`);
          return;
        }
      }
      onStack.delete(v);
      postorder.push(v);
      record(`Hoàn tất ${v}, thêm vào postorder`);
    };

    for (const id of sortedIds) {
      if (!markedSet.has(id) && !hasCycle) {
        dfsTopo(id);
      }
    }
    if (!hasCycle) {
      order = [...postorder].reverse();
      record(`Thứ tự Tô-pô: ${order.join(' -> ')}`);
    }
    return snapshots;
  }

  if (input.algorithm === 'prim') {
    const startOrder = [...sources, ...vertexIds.filter((id) => !sources.includes(id)).sort(cmpId)];
    record('Khởi tạo Prim (Lazy Min-PQ)');

    const pq: { edge: GraphEdge; to: string; from: string }[] = [];
    const visit = (v: string) => {
      markedSet.add(v);
      for (const next of adj[v]) {
        if (!markedSet.has(next.to)) {
          pq.push({ edge: next.edge, from: v, to: next.to });
        }
      }
      pq.sort((a, b) => cmpEdges(a.edge, b.edge));
      pendingEdges = pq.map((p) => p.edge);
    };

    for (const root of startOrder) {
      if (markedSet.has(root)) continue;
      visit(root);
      record(`Bắt đầu thành phần Prim tại ${root}`);

      while (pq.length > 0) {
        const minItem = pq.shift()!;
        pendingEdges = pq.map((p) => p.edge);
        if (markedSet.has(minItem.from) && markedSet.has(minItem.to)) {
          continue;
        }
        const target = markedSet.has(minItem.from) ? minItem.to : minItem.from;
        const parent = target === minItem.to ? minItem.from : minItem.to;
        selectedEdges.push(minItem.edge);
        edgeTo[target] = parent;
        totalWeight += minItem.edge.weight;
        visit(target);
        record(`Prim chọn cạnh (${parent}, ${target}, w=${minItem.edge.weight}) · tổng = ${totalWeight}`);
      }
    }
    return snapshots;
  }

  if (input.algorithm === 'kruskal') {
    const parent: Record<string, string> = {};
    for (const id of vertexIds) {
      parent[id] = id;
      components[id] = id;
    }
    const find = (x: string): string => {
      while (parent[x] !== x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
      }
      return x;
    };
    const refreshComponents = () => {
      for (const id of vertexIds) {
        components[id] = find(id);
      }
    };

    const sortedEdges = [...input.edges].sort(cmpEdges);
    pendingEdges = [...sortedEdges];
    record('Khởi tạo Kruskal với danh sách cạnh tăng dần theo trọng số');

    for (let i = 0; i < sortedEdges.length; i += 1) {
      const edge = sortedEdges[i];
      pendingEdges = sortedEdges.slice(i + 1);
      const r1 = find(edge.from);
      const r2 = find(edge.to);
      if (r1 !== r2) {
        if (cmpId(r1, r2) <= 0) parent[r2] = r1;
        else parent[r1] = r2;
        refreshComponents();
        selectedEdges.push(edge);
        totalWeight += edge.weight;
        markedSet.add(edge.from);
        markedSet.add(edge.to);
        record(`Kruskal chọn (${edge.from}, ${edge.to}, w=${edge.weight}) · tổng = ${totalWeight}`);
      }
    }
    return snapshots;
  }

  // Multi-source Dijkstra (equivalent to synthetic super-source connected at weight 0 to every source)
  for (const s of sources) {
    distTo[s] = 0;
    edgeTo[s] = null;
    queue.push({ vertex: s, priority: 0 });
  }
  queue.sort((a, b) => a.priority - b.priority || cmpId(a.vertex, b.vertex));
  record(`Khởi tạo Dijkstra đa nguồn: ${sources.join(', ')} (d = 0)`);

  while (queue.length > 0) {
    queue.sort((a, b) => a.priority - b.priority || cmpId(a.vertex, b.vertex));
    const current = queue.shift()!;
    const currentDist = distTo[current.vertex];
    if (currentDist === null || current.priority > currentDist || markedSet.has(current.vertex)) {
      continue;
    }
    markedSet.add(current.vertex);
    record(`Lấy đỉnh ${current.vertex} khỏi PQ (dist = ${currentDist})`);

    for (const next of adj[current.vertex]) {
      const candDist = currentDist + next.weight;
      const existingDist = distTo[next.to];
      // Strict `<` preserves the first predecessor on equal-distance ties.
      if (existingDist === null || candDist < existingDist) {
        distTo[next.to] = candDist;
        edgeTo[next.to] = current.vertex;
        const existingIdx = queue.findIndex((q) => q.vertex === next.to);
        if (existingIdx >= 0) {
          queue[existingIdx] = { vertex: next.to, priority: candDist };
        } else {
          queue.push({ vertex: next.to, priority: candDist });
        }
        queue.sort((a, b) => a.priority - b.priority || cmpId(a.vertex, b.vertex));
        record(`Relax ${current.vertex} → ${next.to}: distTo[${next.to}] = ${candDist}`);
      }
    }
  }
  return snapshots;
}

export function pathTo(state: GraphState, target: string): readonly string[] | null {
  if (!(target in state.distTo) || state.distTo[target] === null) {
    return null;
  }
  const route: string[] = [];
  const seen = new Set<string>();
  let cur: string | null = target;
  while (cur !== null) {
    if (seen.has(cur)) return null;
    seen.add(cur);
    route.push(cur);
    cur = state.edgeTo[cur] ?? null;
  }
  return route.reverse();
}

export function fuelForReturnRoutes(
  routes: readonly (readonly string[])[],
): Readonly<Record<string, number>> {
  const fuel: Record<string, number> = {};
  for (const route of routes) {
    for (let i = 1; i < route.length; i += 1) {
      const departureIsland = route[i];
      fuel[departureIsland] = (fuel[departureIsland] ?? 0) + 1;
    }
  }
  return fuel;
}
