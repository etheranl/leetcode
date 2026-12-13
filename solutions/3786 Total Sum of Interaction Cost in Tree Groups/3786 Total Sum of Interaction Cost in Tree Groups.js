/**
 * @desc see:https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} group
 * @return {number}
 */
var interactionCosts = function(n, edges, group) {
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
  let maxG = 0;
  for (let i = 0; i < n; i++) {
    if (group[i] > maxG) maxG = group[i];
  }
  const total = new Int32Array(maxG + 1);
  for (let i = 0; i < n; i++) {
    total[group[i]]++;
  }
  const sub = new Int32Array(n);
  let result = 0;
  for (let g = 1; g <= maxG; g++) {
    const tot = total[g];
    if (tot < 2) continue;
    sub.fill(0);
    for (let i = n - 1; i >= 1; i--) {
      const u = order[i];
      const c = sub[u] + (group[u] === g ? 1 : 0);
      if (c > 0) {
        result += c * (tot - c);
        sub[parent[u]] += c;
      }
    }
  }
  return result;
};
