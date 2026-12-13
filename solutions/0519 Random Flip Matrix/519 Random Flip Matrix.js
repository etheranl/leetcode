/**
 * @desc see:https://leetcode.com/problems/random-flip-matrix/description/
 */

/**
 * @param {number} m
 * @param {number} n
 */
var Solution = function (m, n) {
  this.cols = n;
  this.total = m * n;
  this.remaining = this.total;
  this.swapped = new Map();
};

/**
 * @return {number[]}
 */
Solution.prototype.flip = function () {
  const pick = Math.floor(Math.random() * this.remaining--);
  const value = this.swapped.has(pick) ? this.swapped.get(pick) : pick;
  this.swapped.set(pick, this.swapped.has(this.remaining) ? this.swapped.get(this.remaining) : this.remaining);
  return [Math.floor(value / this.cols), value % this.cols];
};

/**
 * @return {void}
 */
Solution.prototype.reset = function () {
  this.remaining = this.total;
  this.swapped.clear();
};
