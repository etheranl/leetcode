/**
 * @desc see:https://leetcode.com/problems/reverse-string-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var reverseStr = function (s, k) {
  const chars = s.split('');
  for (let start = 0; start < chars.length; start += 2 * k) {
    for (let l = start, r = Math.min(start + k, chars.length) - 1; l < r; l++, r--) [chars[l], chars[r]] = [chars[r], chars[l]];
  }
  return chars.join('');
};
