/**
 * @desc see:https://leetcode.com/problems/complex-number-multiplication/description/
 */

/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var complexNumberMultiply = function (num1, num2) {
  const parse = (s) => s.slice(0, -1).split('+').map(Number);
  const [a, b] = parse(num1), [c, d] = parse(num2);
  return (a * c - b * d) + '+' + (a * d + b * c) + 'i';
};
