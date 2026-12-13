/**
 * @desc see:https://leetcode.com/problems/remove-9/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var newInteger = function(n) {
  let result = 0;
  let base = 1;

  while (n > 0) {
    result += (n % 9) * base;
    n = Math.floor(n / 9);
    base *= 10;
  }

  return result;
};
