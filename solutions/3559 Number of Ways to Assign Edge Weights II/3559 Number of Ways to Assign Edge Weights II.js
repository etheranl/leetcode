/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var assignEdgeWeights = function(edges, queries) {
  const n = edges.length + 1;
  const m = 32 - Math.clz32(n);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const up = Array.from({ length: m }, () => new Int32Array(n + 1));
  const depth = new Int32Array(n + 1);
  const queue = new Int32Array(n);
  let head = 0;
  let tail = 0;
  queue[tail++] = 1;

  while (head < tail) {
    const u = queue[head++];
    const p = up[0][u];
    const list = adj[u];
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (v === p) continue;
      up[0][v] = u;
      depth[v] = depth[u] + 1;
      queue[tail++] = v;
    }
  }

  for (let j = 1; j < m; j++) {
    const prev = up[j - 1];
    const curr = up[j];
    for (let i = 1; i <= n; i++) {
      curr[i] = prev[prev[i]];
    }
  }

  const MOD = 1000000007;
  const pow2 = new Int32Array(n);
  pow2[0] = 1;
  for (let i = 1; i < n; i++) {
    pow2[i] = (pow2[i - 1] * 2) % MOD;
  }

  const res = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const u = queries[i][0];
    const v = queries[i][1];
    let x = u;
    let y = v;
    if (depth[x] < depth[y]) {
      const tmp = x;
      x = y;
      y = tmp;
    }
    let diff = depth[x] - depth[y];
    for (let j = 0; diff > 0; j++, diff >>= 1) {
      if (diff & 1) x = up[j][x];
    }
    if (x !== y) {
      for (let j = m - 1; j >= 0; j--) {
        if (up[j][x] !== up[j][y]) {
          x = up[j][x];
          y = up[j][y];
        }
      }
      x = up[0][x];
    }
    const d = depth[u] + depth[v] - 2 * depth[x];
    res[i] = d === 0 ? 0 : pow2[d - 1];
  }
  return res;
};
