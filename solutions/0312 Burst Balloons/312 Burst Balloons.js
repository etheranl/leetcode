/**
 * @desc see:https://leetcode.com/problems/burst-balloons/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxCoins = function (nums) {
  const vals = [1, ...nums, 1], n = vals.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let len = 2; len < n; len++) {
    for (let l = 0; l + len < n; l++) {
      const r = l + len;
      for (let k = l + 1; k < r; k++) dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + vals[l] * vals[k] * vals[r]);
    }
  }
  return dp[0][n - 1];
};
