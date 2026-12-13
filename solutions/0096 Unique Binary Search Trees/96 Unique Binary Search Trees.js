/**
 * @desc see:https://leetcode.com/problems/unique-binary-search-trees/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var numTrees = function (n) {
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (let i = 1; i <= n; i++) for (let j = 0; j < i; j++) dp[i] += dp[j] * dp[i - 1 - j];
  return dp[n];
};
