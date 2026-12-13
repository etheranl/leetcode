/**
 * @desc see:https://leetcode.com/problems/k-diff-pairs-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findPairs = function (nums, k) {
  const count = new Map();
  for (const num of nums) count.set(num, (count.get(num) || 0) + 1);
  let pairs = 0;
  for (const [num, freq] of count) if (k === 0 ? freq > 1 : count.has(num + k)) pairs++;
  return pairs;
};
