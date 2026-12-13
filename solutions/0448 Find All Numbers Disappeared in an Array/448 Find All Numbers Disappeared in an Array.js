/**
 * @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function (nums) {
  for (const num of nums) {
    const i = Math.abs(num) - 1;
    if (nums[i] > 0) nums[i] = -nums[i];
  }
  const result = [];
  for (let i = 0; i < nums.length; i++) if (nums[i] > 0) result.push(i + 1);
  return result;
};
