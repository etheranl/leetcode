/**
 * @desc see:https://leetcode.com/problems/target-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var findTargetSumWays = function (nums, target) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (Math.abs(target) > total || (total + target) % 2) return 0;
  const goal = (total + target) / 2, dp = new Array(goal + 1).fill(0);
  dp[0] = 1;
  for (const num of nums) for (let s = goal; s >= num; s--) dp[s] += dp[s - num];
  return dp[goal];
};
