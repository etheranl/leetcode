/**
 * @desc see:https://leetcode.com/problems/reverse-integer/description/
 */

/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
  const sign = x < 0 ? -1 : 1;
  let n = Math.abs(x), result = 0;
  while (n > 0) {
    result = result * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  result *= sign;
  return result < -(2 ** 31) || result > 2 ** 31 - 1 ? 0 : result;
};
