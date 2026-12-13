/**
 * @desc see:https://leetcode.com/problems/hamming-distance/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var hammingDistance = function (x, y) {
  let count = 0;
  for (let diff = x ^ y; diff; diff &= diff - 1) count++;
  return count;
};
