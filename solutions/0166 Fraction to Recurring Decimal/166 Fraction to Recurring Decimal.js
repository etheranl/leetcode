/**
 * @desc see:https://leetcode.com/problems/fraction-to-recurring-decimal/description/
 */

/**
 * @param {number} numerator
 * @param {number} denominator
 * @return {string}
 */
var fractionToDecimal = function (numerator, denominator) {
  if (numerator === 0) return '0';
  let result = (numerator < 0) !== (denominator < 0) ? '-' : '';
  let n = Math.abs(numerator);
  const d = Math.abs(denominator);
  result += Math.floor(n / d);
  n %= d;
  if (n === 0) return result;
  result += '.';
  const seen = new Map();
  while (n !== 0) {
    if (seen.has(n)) {
      const idx = seen.get(n);
      return result.slice(0, idx) + '(' + result.slice(idx) + ')';
    }
    seen.set(n, result.length);
    n *= 10;
    result += Math.floor(n / d);
    n %= d;
  }
  return result;
};
