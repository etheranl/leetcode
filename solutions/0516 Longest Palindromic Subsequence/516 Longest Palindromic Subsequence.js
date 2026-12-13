/**
 * @desc see:https://leetcode.com/problems/longest-palindromic-subsequence/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var longestPalindromeSubseq = function (s) {
  const n = s.length;
  let dp = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const cur = new Array(n).fill(0);
    cur[i] = 1;
    for (let j = i + 1; j < n; j++) cur[j] = s[i] === s[j] ? dp[j - 1] + 2 : Math.max(dp[j], cur[j - 1]);
    dp = cur;
  }
  return dp[n - 1];
};
