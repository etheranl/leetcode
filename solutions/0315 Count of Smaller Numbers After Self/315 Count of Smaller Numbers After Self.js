/**
 * @desc see:https://leetcode.com/problems/count-of-smaller-numbers-after-self/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var countSmaller = function (nums) {
  const OFFSET = 10001, tree = new Array(2 * OFFSET + 2).fill(0), result = new Array(nums.length);
  for (let i = nums.length - 1; i >= 0; i--) {
    const pos = nums[i] + OFFSET;
    let count = 0;
    for (let j = pos - 1; j > 0; j -= j & -j) count += tree[j];
    result[i] = count;
    for (let j = pos; j < tree.length; j += j & -j) tree[j]++;
  }
  return result;
};
