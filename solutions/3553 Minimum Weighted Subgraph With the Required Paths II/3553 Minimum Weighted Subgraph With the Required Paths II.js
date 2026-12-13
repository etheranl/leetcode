/**
 * @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var minimumWeight = function(edges, queries) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    const w = edges[i][2];
    adj[u].push(v, w);
    adj[v].push(u, w);
  }

  const nodeQ = Array.from({ length: n }, () => []);
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    nodeQ[q[0]].push(i);
    nodeQ[q[1]].push(i);
    nodeQ[q[2]].push(i);
  }

  const uf = new Int32Array(n);
  const rank = new Int32Array(n);
  const anc = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    uf[i] = i;
    anc[i] = i;
  }

  const find = (x) => {
    let r = x;
    while (uf[r] !== r) r = uf[r];
    while (uf[x] !== r) {
      const next = uf[x];
      uf[x] = r;
      x = next;
    }
    return r;
  };

  const union = (x, y) => {
    let rx = find(x);
    let ry = find(y);
    if (rx === ry) return;
    if (rank[rx] > rank[ry]) {
      const tmp = rx;
      rx = ry;
      ry = tmp;
    }
    uf[rx] = ry;
    if (rank[rx] === rank[ry]) rank[ry]++;
  };

  const visited = new Uint8Array(n);
  const iter = new Int32Array(n);
  const parent = new Int32Array(n).fill(-1);
  const dist = new Float64Array(n);
  const res = new Array(queries.length).fill(0);

  const stk = [0];
  while (stk.length) {
    const u = stk[stk.length - 1];
    if (!visited[u]) {
      const qs = nodeQ[u];
      for (let i = 0; i < qs.length; i++) {
        const qi = qs[i];
        res[qi] += dist[u];
        const q = queries[qi];
        if (visited[q[0]]) res[qi] -= dist[anc[find(q[0])]];
        if (visited[q[1]]) res[qi] -= dist[anc[find(q[1])]];
        if (visited[q[2]]) res[qi] -= dist[anc[find(q[2])]];
      }
      visited[u] = 1;
    }

    const list = adj[u];
    let idx = iter[u];
    while (idx < list.length && visited[list[idx]]) idx += 2;
    if (idx < list.length) {
      const v = list[idx];
      const w = list[idx + 1];
      iter[u] = idx + 2;
      dist[v] = dist[u] + w;
      parent[v] = u;
      stk.push(v);
    } else {
      stk.pop();
      const p = parent[u];
      if (p !== -1) {
        union(u, p);
        anc[find(p)] = p;
      }
    }
  }
  return res;
};
