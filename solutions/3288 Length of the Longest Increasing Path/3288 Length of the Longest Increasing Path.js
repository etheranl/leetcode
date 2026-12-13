/**
 * @desc see:https://leetcode.com/problems/length-of-the-longest-increasing-path/description/
 */

/**
 * @param {number[][]} coordinates
 * @param {number} k
 * @return {number}
 */
var maxPathLength = function(coordinates, k) {
  const tx = coordinates[k][0];
  const ty = coordinates[k][1];
  const left = [];
  const right = [];
  for (let i = 0; i < coordinates.length; i++) {
    const p = coordinates[i];
    if (p[0] < tx && p[1] < ty) {
      left.push(p);
    } else if (p[0] > tx && p[1] > ty) {
      right.push(p);
    }
  }

  const cmp = (a, b) => (a[0] !== b[0] ? a[0] - b[0] : b[1] - a[1]);
  left.sort(cmp);
  right.sort(cmp);

  function lis(pts) {
    const tails = [];
    for (let i = 0; i < pts.length; i++) {
      const y = pts[i][1];
      let lo = 0;
      let hi = tails.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tails[mid] < y) lo = mid + 1;
        else hi = mid;
      }
      if (lo === tails.length) tails.push(y);
      else tails[lo] = y;
    }
    return tails.length;
  }

  return lis(left) + 1 + lis(right);
};
