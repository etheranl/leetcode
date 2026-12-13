/**
 * @desc see:https://leetcode.com/problems/shortest-unsorted-continuous-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findUnsortedSubarray = function (nums) {
  const n = nums.length;
  let end = -1, start = 0, max = -Infinity, min = Infinity;
  for (let i = 0; i < n; i++) {
    if (nums[i] < max) end = i; else max = nums[i];
    const j = n - 1 - i;
    if (nums[j] > min) start = j; else min = nums[j];
  }
  return end === -1 ? 0 : end - start + 1;
};
