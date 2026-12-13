/**
 * @desc see:https://leetcode.com/problems/smallest-number-with-given-digit-product/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
var smallestNumber = function(n) {
  if (n < 10) return n.toString();

  const digits = [];
  let remaining = BigInt(n);
  for (let digit = 9; digit > 1 && remaining > 1n; digit--) {
    const bigDigit = BigInt(digit);
    while (remaining % bigDigit === 0n) {
      digits.push(digit);
      remaining /= bigDigit;
    }
  }

  if (remaining !== 1n) return '-1';

  return digits.reverse().join('');
};
