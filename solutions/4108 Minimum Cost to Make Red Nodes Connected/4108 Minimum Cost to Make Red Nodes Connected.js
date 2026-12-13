/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/description/
 */

/**
 * @param {number} n
 * @param {string} colors
 * @param {number[][]} edges
 * @return {number}
 */
var minCost = function(n, colors, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0], v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const order = new Int32Array(n);
  const parent = new Int32Array(n).fill(-2);
  parent[0] = -1;
  const stk = [0];
  let idx = 0;
  while (stk.length > 0) {
    const u = stk.pop();
    order[idx++] = u;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (parent[v] === -2) {
        parent[v] = u;
        stk.push(v);
      }
    }
  }

  const dp1 = new Float64Array(n).fill(1);
  const dp2 = new Float64Array(n);
  let total = 0, mn = 0;

  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    const p = parent[u];
    const nbrs = adj[u];
    let sz = 1;
    let delta = 0;
    for (let j = 0; j < nbrs.length; j++) {
      const v = nbrs[j];
      if (v === p) continue;
      sz += dp1[v];
      if (dp2[v] < 0) delta += dp2[v];
    }
    dp1[u] = sz;
    if (colors[u] === 'R') {
      total += sz;
      delta -= sz;
    } else {
      delta += sz;
    }
    dp2[u] = delta;
    if (delta < mn) mn = delta;
  }
  return total + mn;
};
