/**
 * @desc see:https://leetcode.com/problems/number-of-digit-one/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countDigitOne = function (n) {
  let count = 0;
  for (let p = 1; p <= n; p *= 10) {
    const high = Math.floor(n / (p * 10)), cur = Math.floor(n / p) % 10, low = n % p;
    count += high * p + (cur > 1 ? p : cur === 1 ? low + 1 : 0);
  }
  return count;
};
