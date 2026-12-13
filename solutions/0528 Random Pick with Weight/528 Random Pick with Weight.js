/**
 * @desc see:https://leetcode.com/problems/random-pick-with-weight/description/
 */

/**
 * @param {number[]} w
 */
var Solution = function (w) {
  this.prefix = [];
  let total = 0;
  for (const weight of w) this.prefix.push(total += weight);
};

/**
 * @return {number}
 */
Solution.prototype.pickIndex = function () {
  const target = Math.random() * this.prefix[this.prefix.length - 1];
  let lo = 0, hi = this.prefix.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (this.prefix[mid] > target) hi = mid; else lo = mid + 1;
  }
  return lo;
};
