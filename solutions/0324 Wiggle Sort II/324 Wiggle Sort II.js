/**
 * @desc see:https://leetcode.com/problems/wiggle-sort-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var wiggleSort = function (nums) {
  const sorted = nums.slice().sort((a, b) => a - b), n = nums.length;
  let small = (n - 1) >> 1, large = n - 1;
  for (let i = 0; i < n; i++) nums[i] = i % 2 === 0 ? sorted[small--] : sorted[large--];
};
