/**
 * @desc see:https://leetcode.com/problems/number-of-great-partitions/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countPartitions = function(nums, k) {
  let sum = 0;
  for (const v of nums) sum += v;
  if (sum < k * 2) return 0;

  const MOD = 1000000007;
  const dp = new Int32Array(k);
  dp[0] = 1;
  let totalWays = 1;
  for (const v of nums) {
    totalWays = (totalWays * 2) % MOD;
    if (v < k) {
      for (let j = k - 1; j >= v; j--) {
        let val = dp[j] + dp[j - v];
        if (val >= MOD) val -= MOD;
        dp[j] = val;
      }
    }
  }

  let bad = 0;
  for (let j = 0; j < k; j++) {
    bad += dp[j];
    if (bad >= MOD) bad -= MOD;
  }
  return ((totalWays - ((bad * 2) % MOD)) % MOD + MOD) % MOD;
};
