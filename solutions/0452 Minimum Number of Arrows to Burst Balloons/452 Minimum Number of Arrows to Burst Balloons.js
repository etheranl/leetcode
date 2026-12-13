/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var findMinArrowShots = function (points) {
  points.sort((a, b) => a[1] - b[1]);
  let arrows = 0, end = -Infinity;
  for (const [start, finish] of points) {
    if (start > end) {
      arrows++;
      end = finish;
    }
  }
  return arrows;
};
