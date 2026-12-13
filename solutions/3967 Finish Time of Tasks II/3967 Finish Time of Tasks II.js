/**
 * @desc see:https://leetcode.com/problems/finish-time-of-tasks-ii/description/
 */

var finishTime = function(n, edges, baseTime) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0], v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let tail = 0;
  order[tail++] = 0;
  for (let head = 0; head < tail; head++) {
    const u = order[head];
    const neighbors = adj[u];
    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      if (v === parent[u]) continue;
      parent[v] = u;
      order[tail++] = v;
    }
  }

  const dp = new Array(n).fill(0n);
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const p = parent[u];
    const neighbors = adj[u];
    let mx = null, mn = null;
    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      if (v === p) continue;
      const val = dp[v];
      if (mx === null || val > mx) mx = val;
      if (mn === null || val < mn) mn = val;
    }
    dp[u] = (mx !== null ? 2n * mx - mn : 0n) + BigInt(baseTime[u]);
  }

  let result = null;
  const up = new Array(n).fill(0n);
  for (let idx = 0; idx < n; idx++) {
    const u = order[idx];
    const p = parent[u];
    const neighbors = adj[u];
    let mx1 = null, mx2 = null, mn1 = null, mn2 = null;
    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      const x = v !== p ? dp[v] : up[u];
      if (mx1 === null || x > mx1) { mx2 = mx1; mx1 = x; }
      else if (mx2 === null || x > mx2) { mx2 = x; }
      if (mn1 === null || x < mn1) { mn2 = mn1; mn1 = x; }
      else if (mn2 === null || x < mn2) { mn2 = x; }
    }
    const base = BigInt(baseTime[u]);
    const total = (mx1 !== null ? 2n * mx1 - mn1 : 0n) + base;
    if (result === null || total < result) result = total;

    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      if (v === p) continue;
      const dv = dp[v];
      const mx = dv !== mx1 ? mx1 : mx2;
      const mn = dv !== mn1 ? mn1 : mn2;
      up[v] = (mx !== null ? 2n * mx - mn : 0n) + base;
    }
  }
  return Number(result);
};
