/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves2 = function (nums) {
  nums.sort((a, b) => a - b);
  const median = nums[nums.length >> 1];
  return nums.reduce((total, num) => total + Math.abs(num - median), 0);
};
