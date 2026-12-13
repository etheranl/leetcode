/**
 * @desc see:https://leetcode.com/problems/range-sum-query-immutable/description/
 */

/**
 * @param {number[]} nums
 */
var NumArray = function (nums) {
  this.prefix = [0];
  for (const num of nums) this.prefix.push(this.prefix[this.prefix.length - 1] + num);
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {
  return this.prefix[right + 1] - this.prefix[left];
};
