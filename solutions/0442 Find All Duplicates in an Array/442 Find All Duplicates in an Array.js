/**
 * @desc see:https://leetcode.com/problems/find-all-duplicates-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDuplicates = function (nums) {
  const result = [];
  for (const num of nums) {
    const i = Math.abs(num) - 1;
    if (nums[i] < 0) result.push(i + 1);
    else nums[i] = -nums[i];
  }
  return result;
};
