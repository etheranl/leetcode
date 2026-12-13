/**
 * @desc see:https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/description/
 */

/**
 * @param {number[][]} rects
 */
var Solution = function (rects) {
  this.rects = rects;
  this.prefix = [];
  let total = 0;
  for (const [a, b, x, y] of rects) {
    total += (x - a + 1) * (y - b + 1);
    this.prefix.push(total);
  }
};

/**
 * @return {number[]}
 */
Solution.prototype.pick = function () {
  const target = Math.floor(Math.random() * this.prefix[this.prefix.length - 1]);
  let lo = 0, hi = this.prefix.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (this.prefix[mid] > target) hi = mid; else lo = mid + 1;
  }
  const [a, b, x] = this.rects[lo];
  const offset = target - (lo ? this.prefix[lo - 1] : 0), width = x - a + 1;
  return [a + (offset % width), b + Math.floor(offset / width)];
};
