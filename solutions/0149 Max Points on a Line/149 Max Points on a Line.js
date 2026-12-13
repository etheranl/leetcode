/**
 * @desc see:https://leetcode.com/problems/max-points-on-a-line/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPoints = function (points) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  let best = 1;
  for (let i = 0; i < points.length; i++) {
    const slopes = new Map();
    for (let j = i + 1; j < points.length; j++) {
      let dx = points[j][0] - points[i][0], dy = points[j][1] - points[i][1];
      const g = gcd(Math.abs(dx), Math.abs(dy));
      dx /= g;
      dy /= g;
      if (dx < 0 || (dx === 0 && dy < 0)) {
        dx = -dx;
        dy = -dy;
      }
      const key = dx + ',' + dy;
      const count = (slopes.get(key) || 1) + 1;
      slopes.set(key, count);
      best = Math.max(best, count);
    }
  }
  return best;
};
