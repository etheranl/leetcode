/**
 * @desc see:https://leetcode.com/problems/maximal-square/description/
 */

/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalSquare = function (matrix) {
  const n = matrix[0].length;
  let dp = new Array(n + 1).fill(0), best = 0;
  for (const row of matrix) {
    const cur = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++) {
      if (row[j - 1] !== '1') continue;
      cur[j] = 1 + Math.min(dp[j], dp[j - 1], cur[j - 1]);
      best = Math.max(best, cur[j]);
    }
    dp = cur;
  }
  return best * best;
};
