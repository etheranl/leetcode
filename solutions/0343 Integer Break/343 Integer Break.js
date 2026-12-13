/**
 * @desc see:https://leetcode.com/problems/integer-break/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var integerBreak = function (n) {
  if (n <= 3) return n - 1;
  const threes = Math.floor(n / 3), rest = n % 3;
  if (rest === 0) return 3 ** threes;
  if (rest === 1) return 3 ** (threes - 1) * 4;
  return 3 ** threes * 2;
};
