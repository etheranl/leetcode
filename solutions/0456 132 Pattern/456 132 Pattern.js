/**
 * @desc see:https://leetcode.com/problems/132-pattern/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var find132pattern = function (nums) {
  const stack = [];
  let third = -Infinity;
  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] < third) return true;
    while (stack.length && stack[stack.length - 1] < nums[i]) third = stack.pop();
    stack.push(nums[i]);
  }
  return false;
};
