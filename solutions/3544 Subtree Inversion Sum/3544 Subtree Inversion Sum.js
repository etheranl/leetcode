/**
 * @desc see:https://leetcode.com/problems/subtree-inversion-sum/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subtreeInversionSum = function(edges, nums, k) {
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n).fill(-1);
  const total = new Float64Array(n);
  const pos = new Float64Array(n);
  const neg = new Float64Array(n);
  const dp0 = [];
  const dp1 = [];

  const stk = [0];
  while (stk.length) {
    const u = stk.pop();
    if (u >= 0) {
      dp0.push(0);
      dp1.push(0);
      total[u] = nums[u];
      stk.push(~u);
      const list = adj[u];
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        if (v === parent[u]) continue;
        parent[v] = u;
        stk.push(v);
      }
    } else {
      const node = ~u;
      const d0 = dp0.pop();
      const d1 = dp1.pop();
      const curTotal = total[node];
      const curPos = Math.max(pos[node], d1 - 2 * curTotal);
      const curNeg = Math.max(neg[node], d0 + 2 * curTotal);
      pos[node] = curPos;
      neg[node] = curNeg;
      if (dp0.length >= k) {
        dp0[dp0.length - k] += curPos;
        dp1[dp1.length - k] += curNeg;
      }
      const p = parent[node];
      if (p !== -1) {
        total[p] += curTotal;
        pos[p] += curPos;
        neg[p] += curNeg;
      }
    }
  }
  return total[0] + pos[0];
};
