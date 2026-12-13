/**
 * @desc see:https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/description/
 */

/**
 * @param {string[]} nums
 * @param {number} k
 * @return {string}
 */
var kthLargestNumber = function(nums, k) {
  return String(nums.map(BigInt).sort((a, b) => b - a >= 0 ? 1 : -1)[k - 1]);
};
