/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number[]}
 */
var countOfPairs = function(n, x, y) {
  x--;
  y--;
  if (x > y) {
    const t = x;
    x = y;
    y = t;
  }
  const diff = new Array(n).fill(0);
  const half0 = (y - x) >> 1;
  const half1 = (y - x + 1) >> 1;
  for (let i = 0; i < n; i++) {
    diff[0] += 2;
    const dx = Math.abs(i - x);
    const dy = Math.abs(i - y);
    diff[Math.min(dx, dy + 1)]++;
    diff[Math.min(dy, dx + 1)]++;
    diff[Math.min(i, dy + 1 + x)]--;
    diff[Math.min(n - 1 - i, dx + 1 + (n - 1 - y))]--;
    const outside = (x > i ? x - i : 0) + (i > y ? i - y : 0);
    diff[outside + half0]--;
    diff[outside + half1]--;
  }
  for (let i = 0; i + 1 < n; i++) {
    diff[i + 1] += diff[i];
  }
  return diff;
};
