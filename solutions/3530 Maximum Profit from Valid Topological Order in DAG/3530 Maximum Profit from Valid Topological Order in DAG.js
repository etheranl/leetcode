/**
 * @desc see:https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
  const prereq = new Int32Array(n);
  for (let i = 0; i < edges.length; i++) {
    prereq[edges[i][1]] |= 1 << edges[i][0];
  }

  const pc = new Uint8Array(256);
  for (let i = 1; i < 256; i++) pc[i] = pc[i >> 1] + (i & 1);

  const total = 1 << n;
  const dp = new Int32Array(total).fill(-1);
  dp[0] = 0;

  for (let mask = 0; mask < total; mask++) {
    const cur = dp[mask];
    if (cur === -1) continue;
    const pos = pc[mask & 255] + pc[(mask >> 8) & 255] + pc[mask >> 16] + 1;
    for (let i = 0; i < n; i++) {
      const bit = 1 << i;
      if ((mask & bit) === 0 && (mask & prereq[i]) === prereq[i]) {
        const next = mask | bit;
        const val = cur + pos * score[i];
        if (val > dp[next]) dp[next] = val;
      }
    }
  }
  return dp[total - 1];
};
