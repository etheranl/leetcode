/**
 * @desc see:https://leetcode.com/problems/shortest-path-in-a-weighted-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var treeQueries = function(n, edges, queries) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0] - 1;
    const v = edges[i][1] - 1;
    const w = edges[i][2];
    adj[u].push(v, w);
    adj[v].push(u, w);
  }

  const L = new Int32Array(n);
  const R = new Int32Array(n);
  const parent = new Int32Array(n).fill(-1);
  const dist = new Float64Array(n);
  const edgeW = new Int32Array(n);

  let cnt = 0;
  const stk = [0];
  while (stk.length) {
    const u = stk.pop();
    if (u >= 0) {
      L[u] = cnt++;
      stk.push(~u);
      const list = adj[u];
      for (let i = 0; i < list.length; i += 2) {
        const v = list[i];
        if (v === parent[u]) continue;
        const w = list[i + 1];
        parent[v] = u;
        edgeW[v] = w;
        dist[v] = dist[u] + w;
        stk.push(v);
      }
    } else {
      R[~u] = cnt;
    }
  }

  const bit = new Float64Array(n + 1);
  const add = (i, delta) => {
    for (let x = i + 1; x <= n; x += x & -x) bit[x] += delta;
  };
  const query = (i) => {
    let sum = 0;
    for (let x = i + 1; x > 0; x -= x & -x) sum += bit[x];
    return sum;
  };

  const res = [];
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    if (q[0] === 1) {
      let u = q[1] - 1;
      let v = q[2] - 1;
      const w = q[3];
      if (L[u] > L[v]) {
        const tmp = u;
        u = v;
        v = tmp;
      }
      const diff = w - edgeW[v];
      if (diff !== 0) {
        add(L[v], diff);
        add(R[v], -diff);
        edgeW[v] = w;
      }
    } else {
      const x = q[1] - 1;
      res.push(dist[x] + query(L[x]));
    }
  }
  return res;
};
