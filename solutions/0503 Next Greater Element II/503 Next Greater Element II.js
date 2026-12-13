/**
 * @desc see:https://leetcode.com/problems/next-greater-element-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function (nums) {
  const n = nums.length, result = new Array(n).fill(-1), stack = [];
  for (let i = 0; i < 2 * n; i++) {
    const num = nums[i % n];
    while (stack.length && nums[stack[stack.length - 1]] < num) result[stack.pop()] = num;
    if (i < n) stack.push(i);
  }
  return result;
};
