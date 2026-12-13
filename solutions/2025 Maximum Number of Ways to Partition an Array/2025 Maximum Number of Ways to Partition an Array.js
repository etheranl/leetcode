/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var waysToPartition = function(nums, k) {
  const n = nums.length;
  const prefixSums = [nums[0]];
  const leftDiffs = new Map();
  const rightDiffs = new Map();

  for (let i = 1; i < n; i++) {
    prefixSums[i] = prefixSums[i - 1] + nums[i];
    const diff = prefixSums[i - 1];
    rightDiffs.set(diff, (rightDiffs.get(diff) || 0) + 1);
  }

  const totalSum = prefixSums[n - 1];
  let result = totalSum % 2 === 0 ? (rightDiffs.get(totalSum / 2) || 0) : 0;

  for (let i = 0; i < n; i++) {
    const delta = k - nums[i];
    const newTotalSum = totalSum + delta;

    if (newTotalSum % 2 === 0) {
      const targetSum = newTotalSum / 2;
      const waysFromLeft = leftDiffs.get(targetSum) || 0;
      const waysFromRight = rightDiffs.get(targetSum - delta) || 0;
      result = Math.max(result, waysFromLeft + waysFromRight);
    }

    if (i < n - 1) {
      const currentDiff = prefixSums[i];
      leftDiffs.set(currentDiff, (leftDiffs.get(currentDiff) || 0) + 1);
      rightDiffs.set(currentDiff, rightDiffs.get(currentDiff) - 1);
    }
  }

  return result;
};
