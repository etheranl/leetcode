/**
 * @desc see:https://leetcode.com/problems/teemo-attacking/description/
 */

/**
 * @param {number[]} timeSeries
 * @param {number} duration
 * @return {number}
 */
var findPoisonedDuration = function (timeSeries, duration) {
  let total = 0;
  for (let i = 0; i < timeSeries.length; i++) {
    const gap = i + 1 < timeSeries.length ? timeSeries[i + 1] - timeSeries[i] : duration;
    total += Math.min(gap, duration);
  }
  return total;
};
