/**
 * @desc see:https://leetcode.com/problems/partition-equal-subset-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function (nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2) return false;
  const half = total / 2, dp = new Array(half + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    for (let s = half; s >= num; s--) if (dp[s - num]) dp[s] = true;
    if (dp[half]) return true;
  }
  return dp[half];
};
