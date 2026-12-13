/**
 * @desc see:https://leetcode.com/problems/range-sum-query-mutable/description/
 */

/**
 * @param {number[]} nums
 */
var NumArray = function (nums) {
  this.nums = nums.slice();
  this.tree = new Array(nums.length + 1).fill(0);
  for (let i = 0; i < nums.length; i++) this.add(i + 1, nums[i]);
};

NumArray.prototype.add = function (i, delta) {
  for (; i < this.tree.length; i += i & -i) this.tree[i] += delta;
};

NumArray.prototype.prefix = function (i) {
  let sum = 0;
  for (; i > 0; i -= i & -i) sum += this.tree[i];
  return sum;
};

/** 
 * @param {number} index 
 * @param {number} val
 * @return {void}
 */
NumArray.prototype.update = function (index, val) {
  this.add(index + 1, val - this.nums[index]);
  this.nums[index] = val;
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {
  return this.prefix(right + 1) - this.prefix(left);
};
