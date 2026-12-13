/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var numSubarrayBoundedMax = function(nums, left, right) {
  let result = 0;
  let validCount = 0;
  let prevInvalidGreater = -1;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > right) {
      validCount = 0;
      prevInvalidGreater = i;
    } else if (nums[i] >= left) {
      validCount = i - prevInvalidGreater;
    }

    result += validCount;
  }

  return result;
};
