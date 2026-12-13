'use strict';

const { BinaryHeap } = require('./heap');

/** Dijkstra shortest paths from `src` on non-negative weighted graph adj[u] = [[v, w], ...]. */
function dijkstra(n, adj, src) {
  const dist = new Float64Array(n).fill(Infinity);
  dist[src] = 0;
  const pq = new BinaryHeap((a, b) => a[0] - b[0]);
  pq.push([0, src]);
  while (!pq.isEmpty()) {
    const [d, u] = pq.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      const nd = d + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        pq.push([nd, v]);
      }
    }
  }
  return dist;
}

/** Kahn's Topological Sort — returns topological order or [] if a cycle exists. */
function topoSort(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const indeg = new Int32Array(n);
  for (const [u, v] of edges) {
    adj[u].push(v);
    indeg[v]++;
  }
  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const order = [];
  for (let head = 0; head < q.length; head++) {
    const u = q[head];
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : [];
}

/** Tarjan's algorithm for finding all bridges (critical edges) in an undirected graph. */
function tarjanBridges(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const disc = new Int32Array(n).fill(-1);
  const low = new Int32Array(n);
  const bridges = [];
  let timer = 0;

  const dfs = (u, parent) => {
    disc[u] = low[u] = timer++;
    for (const v of adj[u]) {
      if (v === parent) continue;
      if (disc[v] === -1) {
        dfs(v, u);
        if (low[v] < low[u]) low[u] = low[v];
        if (low[v] > disc[u]) bridges.push([u, v]);
      } else if (disc[v] < low[u]) {
        low[u] = disc[v];
      }
    }
  };

  for (let i = 0; i < n; i++) if (disc[i] === -1) dfs(i, -1);
  return bridges;
}

/** Binary Lifting LCA for rooted tree (0-indexed, root = 0) — O(n log n) build, O(log n) query. */
class BinaryLiftingLCA {
  constructor(n, edges, root = 0) {
    this.LOG = Math.max(1, Math.ceil(Math.log2(n + 1)));
    this.depth = new Int32Array(n);
    this.up = Array.from({ length: this.LOG }, () => new Int32Array(n).fill(-1));
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
      adj[u].push(v);
      adj[v].push(u);
    }
    const order = [root];
    const parent = new Int32Array(n).fill(-1);
    const vis = new Uint8Array(n);
    vis[root] = 1;
    for (let head = 0; head < order.length; head++) {
      const u = order[head];
      for (const v of adj[u]) {
        if (!vis[v]) {
          vis[v] = 1;
          parent[v] = u;
          this.depth[v] = this.depth[u] + 1;
          order.push(v);
        }
      }
    }
    this.up[0] = parent;
    for (let k = 1; k < this.LOG; k++) {
      const prev = this.up[k - 1], cur = this.up[k];
      for (let i = 0; i < n; i++) {
        cur[i] = prev[i] === -1 ? -1 : prev[prev[i]];
      }
    }
  }

  lca(u, v) {
    if (this.depth[u] < this.depth[v]) [u, v] = [v, u];
    let diff = this.depth[u] - this.depth[v];
    for (let k = 0; diff > 0; k++, diff >>= 1) {
      if (diff & 1) u = this.up[k][u];
    }
    if (u === v) return u;
    for (let k = this.LOG - 1; k >= 0; k--) {
      if (this.up[k][u] !== this.up[k][v]) {
        u = this.up[k][u];
        v = this.up[k][v];
      }
    }
    return this.up[0][u];
  }
}

module.exports = { dijkstra, topoSort, tarjanBridges, BinaryLiftingLCA };
