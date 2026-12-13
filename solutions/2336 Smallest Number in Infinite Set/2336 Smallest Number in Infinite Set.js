/**
 * @desc see:https://leetcode.com/problems/smallest-number-in-infinite-set/description/
 */

var SmallestInfiniteSet = function() {
  this.set = new Array(1000).fill(1);
};

/**
 * @return {number}
 */
SmallestInfiniteSet.prototype.popSmallest = function() {
  const num = this.set.findIndex(n => n);
  this.set[num] = 0;
  return num + 1;
};

/**
 * @param {number} num
 * @return {void}
 */
SmallestInfiniteSet.prototype.addBack = function(num) {
  this.set[num - 1] = 1;
};
