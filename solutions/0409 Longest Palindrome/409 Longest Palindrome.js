/**
 * @desc see:https://leetcode.com/problems/longest-palindrome/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function (s) {
  const odd = new Set();
  for (const ch of s) if (!odd.delete(ch)) odd.add(ch);
  return s.length - Math.max(0, odd.size - 1);
};
