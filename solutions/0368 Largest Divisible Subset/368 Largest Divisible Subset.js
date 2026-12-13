/**
 * @desc see:https://leetcode.com/problems/largest-divisible-subset/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var largestDivisibleSubset = function (nums) {
  nums.sort((a, b) => a - b);
  const n = nums.length, dp = new Array(n).fill(1), prev = new Array(n).fill(-1);
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] % nums[j] === 0 && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
    }
    if (dp[i] > dp[best]) best = i;
  }
  const result = [];
  for (let i = best; i >= 0; i = prev[i]) result.push(nums[i]);
  return result.reverse();
};
