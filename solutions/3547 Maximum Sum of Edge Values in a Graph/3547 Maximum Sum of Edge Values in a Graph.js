/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var maxScore = function(n, edges) {
  let a = n;
  let b = n;
  let ans = 0;
  for (let c = n - 1; c >= 1; c--) {
    ans += a * c;
    a = b;
    b = c;
  }
  if (edges.length === n) ans += a * b;
  return ans;
};
