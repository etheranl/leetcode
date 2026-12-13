/**
 * @desc see:https://leetcode.com/problems/count-numbers-with-unique-digits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countNumbersWithUniqueDigits = function (n) {
  let total = 1, product = 9;
  for (let digits = 1; digits <= Math.min(n, 10); digits++) {
    total += product;
    product *= 10 - digits;
  }
  return total;
};
