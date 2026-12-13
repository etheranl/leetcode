/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} firstLen
 * @param {number} secondLen
 * @return {number}
 */
var maxSumTwoNoOverlap = function(nums, firstLen, secondLen) {
  const prefixSums = getPrefixSums(nums);
  let maxFirst = 0;
  let maxSecond = 0;
  let result = 0;

  for (let i = firstLen; i <= nums.length - secondLen; i++) {
    maxFirst = Math.max(maxFirst, prefixSums[i] - prefixSums[i - firstLen]);
    const secondSum = prefixSums[i + secondLen] - prefixSums[i];
    result = Math.max(result, maxFirst + secondSum);
  }

  for (let i = secondLen; i <= nums.length - firstLen; i++) {
    maxSecond = Math.max(maxSecond, prefixSums[i] - prefixSums[i - secondLen]);
    const firstSum = prefixSums[i + firstLen] - prefixSums[i];
    result = Math.max(result, maxSecond + firstSum);
  }

  return result;

  function getPrefixSums(arr) {
    const sums = [0];
    for (let i = 0; i < arr.length; i++) {
      sums.push(sums[i] + arr[i]);
    }
    return sums;
  }
};
