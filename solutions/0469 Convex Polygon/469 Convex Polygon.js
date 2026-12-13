/**
 * @desc see:https://leetcode.com/problems/convex-polygon/description/
 */

/**
 * @param {number[][]} points
 * @return {boolean}
 */
var isConvex = function(points) {
  const n = points.length;
  let prevSign = 0;

  for (let i = 0; i < n; i++) {
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const dx1 = p2[0] - p1[0];
    const dy1 = p2[1] - p1[1];
    const dx2 = p3[0] - p2[0];
    const dy2 = p3[1] - p2[1];
    const crossProduct = dx1 * dy2 - dy1 * dx2;
    const currentSign = Math.sign(crossProduct);

    if (currentSign !== 0) {
      if (prevSign !== 0 && currentSign !== prevSign) {
        return false;
      }
      prevSign = currentSign;
    }
  }

  return true;
};
