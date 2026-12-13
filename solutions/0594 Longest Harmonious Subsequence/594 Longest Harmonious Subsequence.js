/**
 * @desc see:https://leetcode.com/problems/longest-harmonious-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function (nums) {
  const count = new Map();
  for (const num of nums) count.set(num, (count.get(num) || 0) + 1);
  let best = 0;
  for (const [num, freq] of count) if (count.has(num + 1)) best = Math.max(best, freq + count.get(num + 1));
  return best;
};
