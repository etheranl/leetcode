/**
 * @desc see:https://leetcode.com/problems/next-greater-element-i/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function (nums1, nums2) {
  const next = new Map(), stack = [];
  for (const num of nums2) {
    while (stack.length && stack[stack.length - 1] < num) next.set(stack.pop(), num);
    stack.push(num);
  }
  return nums1.map((num) => (next.has(num) ? next.get(num) : -1));
};
