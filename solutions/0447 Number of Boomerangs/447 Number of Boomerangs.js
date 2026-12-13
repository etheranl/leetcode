/**
 * @desc see:https://leetcode.com/problems/number-of-boomerangs/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var numberOfBoomerangs = function (points) {
  let total = 0;
  for (const [x1, y1] of points) {
    const count = new Map();
    for (const [x2, y2] of points) {
      const d = (x1 - x2) ** 2 + (y1 - y2) ** 2, seen = count.get(d) || 0;
      total += 2 * seen;
      count.set(d, seen + 1);
    }
  }
  return total;
};
