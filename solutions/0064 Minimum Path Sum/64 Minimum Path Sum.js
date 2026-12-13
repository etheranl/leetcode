/**
 * @desc see:https://leetcode.com/problems/minimum-path-sum/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var minPathSum = function (grid) {
  const n = grid[0].length;
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (const row of grid) {
    dp[0] += row[0];
    for (let j = 1; j < n; j++) dp[j] = Math.min(dp[j], dp[j - 1]) + row[j];
  }
  return dp[n - 1];
};
