/**
 * @desc see:https://leetcode.com/problems/predict-the-winner/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var predictTheWinner = function (nums) {
  const dp = nums.slice();
  for (let len = 2; len <= nums.length; len++) {
    for (let i = 0; i + len <= nums.length; i++) dp[i] = Math.max(nums[i] - dp[i + 1], nums[i + len - 1] - dp[i]);
  }
  return dp[0] >= 0;
};
