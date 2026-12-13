/**
 * @desc see:https://leetcode.com/problems/time-taken-to-mark-all-nodes/description/
 */

/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var timeTaken = function(edges) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n).fill(-2);
  const order = new Int32Array(n);
  parent[0] = -1;
  order[0] = 0;
  let tail = 1;
  for (let head = 0; head < tail; head++) {
    const u = order[head];
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (parent[v] === -2) {
        parent[v] = u;
        order[tail++] = v;
      }
    }
  }

  const dp1Val = new Int32Array(n);
  const dp1Node = new Int32Array(n).fill(-1);
  const dp2Val = new Int32Array(n);

  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const pu = parent[u];
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (v === pu) continue;
      const w = ((v & 1) ? 1 : 2) + dp1Val[v];
      if (w >= dp1Val[u]) {
        dp2Val[u] = dp1Val[u];
        dp1Val[u] = w;
        dp1Node[u] = v;
      } else if (w > dp2Val[u]) {
        dp2Val[u] = w;
      }
    }
  }

  const up = new Int32Array(n);
  const res = new Array(n);
  for (let idx = 0; idx < n; idx++) {
    const u = order[idx];
    const pu = parent[u];
    const curUp = up[u];
    res[u] = dp1Val[u] > curUp ? dp1Val[u] : curUp;
    const addU = (u & 1) ? 1 : 2;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (v === pu) continue;
      const bestDown = dp1Node[u] === v ? dp2Val[u] : dp1Val[u];
      up[v] = addU + (bestDown > curUp ? bestDown : curUp);
    }
  }
  return res;
};
