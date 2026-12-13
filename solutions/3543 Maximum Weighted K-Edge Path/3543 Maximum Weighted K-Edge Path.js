/**
 * @desc see:https://leetcode.com/problems/maximum-weighted-k-edge-path/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @param {number} t
 * @return {number}
 */
var maxWeight = function(n, edges, k, t) {
  if (k >= n) return -1;
  const mask = (1n << BigInt(t)) - 1n;
  let dp = new Array(n).fill(1n);

  for (let step = 0; step < k; step++) {
    const next = new Array(n).fill(0n);
    let any = false;
    for (let i = 0; i < edges.length; i++) {
      const u = edges[i][0];
      const v = edges[i][1];
      const w = edges[i][2];
      if (dp[u] !== 0n) {
        const shifted = (dp[u] << BigInt(w)) & mask;
        if (shifted !== 0n) {
          next[v] |= shifted;
          any = true;
        }
      }
    }
    if (!any) return -1;
    dp = next;
  }

  let all = 0n;
  for (let i = 0; i < n; i++) all |= dp[i];
  if (all === 0n) return -1;
  return all.toString(2).length - 1;
};
