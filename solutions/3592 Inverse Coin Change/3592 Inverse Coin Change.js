/**
 * @desc see:https://leetcode.com/problems/inverse-coin-change/description/
 */

/**
 * @param {number[]} numWays
 * @return {number[]}
 */
var findCoins = function(numWays) {
  const n = numWays.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  const res = [];
  for (let i = 1; i <= n; i++) {
    const diff = numWays[i - 1] - dp[i];
    if (diff === 1) {
      res.push(i);
      for (let j = i; j <= n; j++) {
        dp[j] += dp[j - i];
      }
    } else if (diff !== 0) {
      return [];
    }
  }
  return res;
};
