/**
 * @desc see:https://leetcode.com/problems/maximum-star-sum-of-a-graph/description/
 */

/**
 * @param {number[]} vals
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
var maxStarSum = function(vals, edges, k) {
  const n = vals.length;
  const g = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    if (vals[b] > 0) g[a].push(vals[b]);
    if (vals[a] > 0) g[b].push(vals[a]);
  }
  let ans = -Infinity;
  for (let i = 0; i < n; i++) {
    const neighbors = g[i];
    neighbors.sort((a, b) => b - a);
    let sum = vals[i];
    const limit = Math.min(k, neighbors.length);
    for (let j = 0; j < limit; j++) {
      sum += neighbors[j];
    }
    if (sum > ans) ans = sum;
  }
  return ans;
};
