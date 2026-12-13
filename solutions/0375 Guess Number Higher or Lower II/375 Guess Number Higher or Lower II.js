/**
 * @desc see:https://leetcode.com/problems/guess-number-higher-or-lower-ii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var getMoneyAmount = function (n) {
  const dp = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(0));
  for (let len = 2; len <= n; len++) {
    for (let lo = 1; lo + len - 1 <= n; lo++) {
      const hi = lo + len - 1;
      let best = Infinity;
      for (let pick = lo; pick <= hi; pick++) best = Math.min(best, pick + Math.max(dp[lo][pick - 1], dp[pick + 1][hi]));
      dp[lo][hi] = best;
    }
  }
  return dp[1][n];
};
