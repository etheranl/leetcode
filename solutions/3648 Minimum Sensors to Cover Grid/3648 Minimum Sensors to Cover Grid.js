/**
 * @desc see:https://leetcode.com/problems/minimum-sensors-to-cover-grid/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var minSensors = function(n, m, k) {
  const side = 2 * k + 1;
  return Math.ceil(n / side) * Math.ceil(m / side);
};
