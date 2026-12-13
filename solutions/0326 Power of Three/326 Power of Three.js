/**
 * @desc see:https://leetcode.com/problems/power-of-three/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfThree = function (n) {
  return n > 0 && 1162261467 % n === 0;
};
