/**
 * @desc see:https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minArraySum = function(nums, k) {
  const dp = new Array(k).fill(Infinity);
  dp[0] = 0;
  let result = 0;
  for (const x of nums) {
    result += x;
    const r = result % k;
    if (dp[r] < result) {
      result = dp[r];
    } else {
      dp[r] = result;
    }
  }
  return result;
};
