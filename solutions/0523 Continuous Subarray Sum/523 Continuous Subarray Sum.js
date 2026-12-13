/**
 * @desc see:https://leetcode.com/problems/continuous-subarray-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var checkSubarraySum = function (nums, k) {
  const first = new Map([[0, -1]]);
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum = (sum + nums[i]) % k;
    if (!first.has(sum)) first.set(sum, i);
    else if (i - first.get(sum) >= 2) return true;
  }
  return false;
};
