/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} waitCost
 * @return {number}
 */
var minCost = function(m, n, waitCost) {
  const dp = new Array(n).fill(Infinity);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let prev = i === 0 && j === 0 ? 0 : Infinity;
      if (i > 0 && dp[j] < prev) prev = dp[j];
      if (j > 0 && dp[j - 1] < prev) prev = dp[j - 1];
      const wait = (i === 0 && j === 0) || (i === m - 1 && j === n - 1) ? 0 : waitCost[i][j];
      dp[j] = prev + wait + (i + 1) * (j + 1);
    }
  }
  return dp[n - 1];
};
