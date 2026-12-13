/**
 * @desc see:https://leetcode.com/problems/shuffle-an-array/description/
 */

/**
 * @param {number[]} nums
 */
var Solution = function (nums) {
  this.original = nums.slice();
};

/**
 * @return {number[]}
 */
Solution.prototype.reset = function () {
  return this.original.slice();
};

/**
 * @return {number[]}
 */
Solution.prototype.shuffle = function () {
  const nums = this.original.slice();
  for (let i = nums.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  return nums;
};
