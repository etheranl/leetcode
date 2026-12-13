/**
 * @desc see:https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequencyScore = function(nums, k) {
  const MOD = 1e9 + 7;

  let sum = 0;
  let result = 0;
  const frequency = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (!frequency.has(nums[i])) {
      frequency.set(nums[i], []);
    }
    sum = adjustSum(sum, nums[i], frequency.get(nums[i]));

    if (i >= k - 1) {
      if (i >= k) {
        sum = adjustSum(sum, nums[i - k], frequency.get(nums[i - k]), false);
      }
      result = Math.max(result, sum);
    }
  }

  return result;

  function adjustSum(sum, value, powers, add = true) {
    sum = (MOD + sum - (powers.length === 0 ? 0 : powers[powers.length - 1])) % MOD;
    if (add) {
      const newPower = (value * (powers.length === 0 ? 1 : powers[powers.length - 1])) % MOD;
      powers.push(newPower);
    } else {
      powers.pop();
    }
    return (sum + (powers.length === 0 ? 0 : powers[powers.length - 1])) % MOD;
  }
};
