/**
 * @desc see:https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} good
 * @return {number[]}
 */
var maxSubgraphScore = function(n, edges, good) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let tail = 1;
  for (let i = 0; i < n; i++) {
    const u = order[i];
    const p = parent[u];
    for (const v of adj[u]) {
      if (v === p) continue;
      parent[v] = u;
      order[tail++] = v;
    }
  }
  const dp = new Array(n);
  for (let i = 0; i < n; i++) {
    dp[i] = good[i] ? 1 : -1;
  }
  for (let i = n - 1; i >= 1; i--) {
    const u = order[i];
    if (dp[u] > 0) {
      dp[parent[u]] += dp[u];
    }
  }
  for (let i = 1; i < n; i++) {
    const u = order[i];
    const up = dp[parent[u]] - (dp[u] > 0 ? dp[u] : 0);
    if (up > 0) {
      dp[u] += up;
    }
  }
  return dp;
};
