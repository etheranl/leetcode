/**
 * @desc see:https://leetcode.com/problems/minimum-time-difference/description/
 */

/**
 * @param {string[]} timePoints
 * @return {number}
 */
var findMinDifference = function (timePoints) {
  if (timePoints.length > 1440) return 0;
  const minutes = timePoints.map((t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))).sort((a, b) => a - b);
  let best = minutes[0] + 1440 - minutes[minutes.length - 1];
  for (let i = 1; i < minutes.length; i++) best = Math.min(best, minutes[i] - minutes[i - 1]);
  return best;
};
