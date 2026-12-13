/**
 * @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAlternatingSum = function(nums) {
  let result = -Infinity;
  let dp00 = -Infinity, dp01 = -Infinity;
  let dp10 = -Infinity, dp11 = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const ndp10 = Math.max(dp11 + x, dp00);
    const ndp11 = Math.max(dp10 - x, dp01);
    const ndp00 = Math.max(dp01, 0) + x;
    const ndp01 = dp00 - x;
    dp10 = ndp10;
    dp11 = ndp11;
    dp00 = ndp00;
    dp01 = ndp01;
    if (dp00 > result) result = dp00;
    if (dp01 > result) result = dp01;
    if (dp10 > result) result = dp10;
    if (dp11 > result) result = dp11;
  }
  return result;
};
