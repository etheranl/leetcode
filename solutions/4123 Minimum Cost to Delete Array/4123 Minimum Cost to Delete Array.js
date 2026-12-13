/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-delete-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function(nums) {
  let dp0 = 0, dp1 = Infinity;
  for (let i = 1; i < nums.length - 1; i++) {
    const x = nums[i];
    const ndp0 = Math.min(dp0, dp1 + x);
    const ndp1 = Math.min(dp1, dp0 + x);
    dp0 = ndp0;
    dp1 = ndp1;
  }
  return dp0 + nums[0] + nums[nums.length - 1];
};
