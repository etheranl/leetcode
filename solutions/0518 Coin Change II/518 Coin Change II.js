/**
 * @desc see:https://leetcode.com/problems/coin-change-ii/description/
 */

/**
 * @param {number} amount
 * @param {number[]} coins
 * @return {number}
 */
var change = function (amount, coins) {
  const dp = new Array(amount + 1).fill(0);
  dp[0] = 1;
  for (const coin of coins) for (let s = coin; s <= amount; s++) dp[s] += dp[s - coin];
  return dp[amount];
};
