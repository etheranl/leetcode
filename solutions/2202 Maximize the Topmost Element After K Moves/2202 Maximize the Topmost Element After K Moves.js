/**
 * @desc see:https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumTop = function(nums, k) {
  const n = nums.length;

  if (n === 1 && k % 2 === 1) return -1;
  if (k === 0) return nums[0];
  if (k === 1) return n > 1 ? nums[1] : -1;

  let result = 0;
  for (let i = 0; i < Math.min(k - 1, n); i++) {
    result = Math.max(result, nums[i]);
  }

  if (k < n) {
    result = Math.max(result, nums[k]);
  }

  return result;
};
