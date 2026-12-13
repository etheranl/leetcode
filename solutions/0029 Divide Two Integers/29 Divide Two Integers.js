/**
 * @desc see:https://leetcode.com/problems/divide-two-integers/description/
 */

/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function (dividend, divisor) {
  const MAX = 2 ** 31 - 1, MIN = -(2 ** 31);
  if (dividend === MIN && divisor === -1) return MAX;
  const negative = (dividend < 0) !== (divisor < 0);
  let a = Math.abs(dividend), quotient = 0;
  const b = Math.abs(divisor);
  while (a >= b) {
    let chunk = b, count = 1;
    while (a >= chunk + chunk) {
      chunk += chunk;
      count += count;
    }
    a -= chunk;
    quotient += count;
  }
  return negative ? -quotient : quotient;
};
