/**
 * @desc see:https://leetcode.com/problems/arithmetic-slices/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfArithmeticSlices = function (nums) {
  let total = 0, run = 0;
  for (let i = 2; i < nums.length; i++) {
    run = nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2] ? run + 1 : 0;
    total += run;
  }
  return total;
};
