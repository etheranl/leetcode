/**
 * @desc see:https://leetcode.com/problems/next-greater-element-iii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var nextGreaterElement = function (n) {
  const digits = String(n).split('');
  let i = digits.length - 2;
  while (i >= 0 && digits[i] >= digits[i + 1]) i--;
  if (i < 0) return -1;
  let j = digits.length - 1;
  while (digits[j] <= digits[i]) j--;
  [digits[i], digits[j]] = [digits[j], digits[i]];
  const result = Number(digits.slice(0, i + 1).concat(digits.slice(i + 1).reverse()).join(''));
  return result > 2 ** 31 - 1 ? -1 : result;
};
