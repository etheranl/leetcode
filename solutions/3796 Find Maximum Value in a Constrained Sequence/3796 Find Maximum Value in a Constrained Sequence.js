/**
 * @desc see:https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/description/
 */

/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[]} diff
 * @return {number}
 */
var findMaxVal = function(n, restrictions, diff) {
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (const [idx, maxVal] of restrictions) {
    if (maxVal < dp[idx]) dp[idx] = maxVal;
  }
  for (let i = 0; i < n - 1; i++) {
    const cand = dp[i] + diff[i];
    if (cand < dp[i + 1]) dp[i + 1] = cand;
  }
  for (let i = n - 2; i >= 0; i--) {
    const cand = dp[i + 1] + diff[i];
    if (cand < dp[i]) dp[i] = cand;
  }
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (dp[i] > ans) ans = dp[i];
  }
  return ans;
};
