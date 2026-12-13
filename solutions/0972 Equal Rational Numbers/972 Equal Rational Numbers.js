/**
 * @desc see:https://leetcode.com/problems/equal-rational-numbers/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isRationalEqual = function(s, t) {
  const valueS = parseRational(s);
  const valueT = parseRational(t);
  return Math.abs(valueS - valueT) < 1e-10;

  function parseRational(str) {
    const [integer, decimal] = str.split('.');
    if (!decimal) return parseInt(integer, 10);

    const openParen = decimal.indexOf('(');
    if (openParen === -1) return parseInt(integer, 10) + parseFloat(`0.${decimal}`);

    const nonRepeating = decimal.slice(0, openParen);
    const repeating = decimal.slice(openParen + 1, -1);
    const nonRepeatValue = nonRepeating ? parseFloat(`0.${nonRepeating}`) : 0;
    const repeatValue = parseInt(repeating, 10) / (10 ** repeating.length - 1)
      / (10 ** nonRepeating.length);

    return parseInt(integer, 10) + nonRepeatValue + repeatValue;
  }
};
