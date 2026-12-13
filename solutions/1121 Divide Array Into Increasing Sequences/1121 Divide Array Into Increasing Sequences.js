/**
 * @desc see:https://leetcode.com/problems/divide-array-into-increasing-sequences/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var canDivideIntoSubsequences = function(nums, k) {
  let maxFrequency = 0;
  let currentFrequency = 1;

  for (let i = 1; i < nums.length; i++) {
    currentFrequency = nums[i] === nums[i - 1] ? currentFrequency + 1 : 1;
    maxFrequency = Math.max(maxFrequency, currentFrequency);
  }

  return k * maxFrequency <= nums.length;
};
