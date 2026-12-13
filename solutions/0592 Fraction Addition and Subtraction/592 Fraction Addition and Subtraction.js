/**
 * @desc see:https://leetcode.com/problems/fraction-addition-and-subtraction/description/
 */

/**
 * @param {string} expression
 * @return {string}
 */
var fractionAddition = function (expression) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  let num = 0, den = 1;
  for (const [, n, d] of expression.matchAll(/([+-]?\d+)\/(\d+)/g)) {
    num = num * Number(d) + Number(n) * den;
    den *= Number(d);
    const g = gcd(Math.abs(num), den);
    num /= g;
    den /= g;
  }
  return num + '/' + den;
};
