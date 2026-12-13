/**
 * @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findXSum = function(nums, k, x) {
  const n = nums.length;
  const result = [];

  for (let i = 0; i <= n - k; i++) {
    const subarray = nums.slice(i, i + k);
    result.push(helper(subarray));
  }

  return result;

  function helper(subarray) {
    const frequency = new Map();

    for (const num of subarray) {
      frequency.set(num, (frequency.get(num) || 0) + 1);
    }

    const elements = Array.from(frequency.entries());
    elements.sort((a, b) => {
      if (a[1] !== b[1]) return b[1] - a[1];
      return b[0] - a[0];
    });

    const topX = elements.slice(0, x);
    let sum = 0;

    for (const [value, count] of topX) {
      sum += value * count;
    }

    return sum;
  }
};
