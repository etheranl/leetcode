/**
 * @desc see:https://leetcode.com/problems/summary-ranges/description/
 */

/**
 * @param {number[]} nums
 * @return {string[]}
 */
var summaryRanges = function (nums) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    const start = nums[i];
    while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) i++;
    result.push(start === nums[i] ? String(start) : start + '->' + nums[i]);
  }
  return result;
};
