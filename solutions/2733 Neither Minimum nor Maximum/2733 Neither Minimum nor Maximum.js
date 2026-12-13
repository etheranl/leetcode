/**
 * @desc see:https://leetcode.com/problems/neither-minimum-nor-maximum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findNonMinOrMax = function(nums) {
  if (nums.length < 3) return -1;
  const minVal = Math.min(nums[0], nums[1], nums[2]);
  const maxVal = Math.max(nums[0], nums[1], nums[2]);

  for (const num of [nums[0], nums[1], nums[2]]) {
    if (num !== minVal && num !== maxVal) return num;
  }

  return -1;
};
