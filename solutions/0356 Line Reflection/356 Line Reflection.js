/**
 * @desc see:https://leetcode.com/problems/line-reflection/description/
 */

/**
 * @param {number[][]} points
 * @return {boolean}
 */
var isReflected = function(points) {
  const pointSet = new Set(points.map(([x, y]) => `${x},${y}`));
  let minX = Infinity;
  let maxX = -Infinity;

  for (const [x] of points) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
  }

  const sum = minX + maxX;
  for (const [x, y] of points) {
    if (!pointSet.has(`${sum - x},${y}`)) {
      return false;
    }
  }

  return true;
};
