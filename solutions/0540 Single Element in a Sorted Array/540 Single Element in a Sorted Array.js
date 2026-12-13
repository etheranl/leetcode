/**
 * @desc see:https://leetcode.com/problems/single-element-in-a-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNonDuplicate = function (nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === nums[mid ^ 1]) lo = mid + 1; else hi = mid;
  }
  return nums[lo];
};
