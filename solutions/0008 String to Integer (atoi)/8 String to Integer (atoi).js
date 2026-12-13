/**
 * @desc see:https://leetcode.com/problems/string-to-integer-atoi/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var myAtoi = function (s) {
  let i = 0;
  while (s[i] === ' ') i++;
  let sign = 1;
  if (s[i] === '+' || s[i] === '-') sign = s[i++] === '-' ? -1 : 1;
  let num = 0;
  while (i < s.length && s[i] >= '0' && s[i] <= '9') {
    num = num * 10 + (s.charCodeAt(i++) - 48);
    if (num > 2 ** 31) break;
  }
  return Math.max(-(2 ** 31), Math.min(2 ** 31 - 1, num * sign));
};
