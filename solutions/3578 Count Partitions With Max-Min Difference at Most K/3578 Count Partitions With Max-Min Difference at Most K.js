/**
 * @desc see:https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countPartitions = function(nums, k) {
  const MOD = 1e9 + 7;
  const n = nums.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;

  let sum = 1;
  const minQueue = [];
  const maxQueue = [];

  for (let left = 0, right = 0; right < n; right++) {
    while (maxQueue.length && nums[right] > nums[maxQueue.at(-1)]) maxQueue.pop();
    maxQueue.push(right);

    while (minQueue.length && nums[right] < nums[minQueue.at(-1)]) minQueue.pop();
    minQueue.push(right);

    while (nums[maxQueue[0]] - nums[minQueue[0]] > k) {
      sum = (sum - dp[left++] + MOD) % MOD;
      if (minQueue[0] < left) minQueue.shift();
      if (maxQueue[0] < left) maxQueue.shift();
    }

    dp[right + 1] = sum;
    sum = (sum + dp[right + 1]) % MOD;
  }

  return dp[n];
};
