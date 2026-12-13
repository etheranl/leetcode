/**
 * @desc see:https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/description/
 */

/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var validSubarraySize = function(nums, threshold) {
  const n = nums.length;
  const stack = [];
  const nextSmaller = new Array(n).fill(n);
  const prevSmaller = new Array(n).fill(-1);

  for (let i = 0; i < n; i++) {
    while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) {
      nextSmaller[stack.pop()] = i;
    }
    if (stack.length) prevSmaller[i] = stack[stack.length - 1];
    stack.push(i);
  }

  for (let i = 0; i < n; i++) {
    const k = nextSmaller[i] - prevSmaller[i] - 1;
    if (k > 0 && nums[i] > threshold / k) {
      return k;
    }
  }

  return -1;
};
