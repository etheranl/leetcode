/**
 * @desc see:https://leetcode.com/problems/distinct-subsequences/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var numDistinct = function (s, t) {
  const dp = new Array(t.length + 1).fill(0);
  dp[0] = 1;
  for (const ch of s) {
    for (let j = t.length; j >= 1; j--) if (t[j - 1] === ch) dp[j] += dp[j - 1];
  }
  return dp[t.length];
};
