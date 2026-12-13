/**
 * @desc see:https://leetcode.com/problems/powx-n/description/
 */

/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
var myPow = function (x, n) {
  let exp = Math.abs(n), result = 1;
  while (exp > 0) {
    if (exp % 2 === 1) result *= x;
    x *= x;
    exp = Math.floor(exp / 2);
  }
  return n < 0 ? 1 / result : result;
};
