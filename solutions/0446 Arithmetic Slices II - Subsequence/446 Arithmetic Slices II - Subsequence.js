/**
 * @desc see:https://leetcode.com/problems/arithmetic-slices-ii-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfArithmeticSlices = function (nums) {
  const n = nums.length, dp = Array.from({ length: n }, () => new Map());
  let total = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const diff = nums[i] - nums[j], prev = dp[j].get(diff) || 0;
      total += prev;
      dp[i].set(diff, (dp[i].get(diff) || 0) + prev + 1);
    }
  }
  return total;
};
