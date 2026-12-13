/**
 * @desc see:https://leetcode.com/problems/bitwise-and-of-numbers-range/description/
 */

/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var rangeBitwiseAnd = function (left, right) {
  let shift = 0;
  while (left !== right) {
    left >>>= 1;
    right >>>= 1;
    shift++;
  }
  return left * 2 ** shift;
};
