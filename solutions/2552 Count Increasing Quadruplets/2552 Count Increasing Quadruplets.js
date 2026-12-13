/**
 * @desc see:https://leetcode.com/problems/count-increasing-quadruplets/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countQuadruplets = function(nums) {
  const n = nums.length;
  const dp = new Int32Array(n);
  let ans = 0;
  for (let l = 0; l < n; l++) {
    let less = 0;
    const x = nums[l];
    for (let j = 0; j < l; j++) {
      if (nums[j] < x) {
        ans += dp[j];
        less++;
      } else if (nums[j] > x) {
        dp[j] += less;
      }
    }
  }
  return ans;
};
