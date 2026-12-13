/**
 * @desc see:https://leetcode.com/problems/maximum-product-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  let best = nums[0], max = nums[0], min = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const candidates = [nums[i], max * nums[i], min * nums[i]];
    max = Math.max(...candidates);
    min = Math.min(...candidates);
    best = Math.max(best, max);
  }
  return best;
};
