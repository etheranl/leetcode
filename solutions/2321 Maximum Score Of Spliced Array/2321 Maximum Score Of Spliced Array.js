/**
 * @desc see:https://leetcode.com/problems/maximum-score-of-spliced-array/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maximumsSplicedArray = function(nums1, nums2) {
  const length = nums1.length;
  let sum1 = 0;
  let sum2 = 0;

  for (let i = 0; i < length; i++) {
    sum1 += nums1[i];
    sum2 += nums2[i];
  }

  let maxGain1 = 0;
  let maxGain2 = 0;
  let currGain1 = 0;
  let currGain2 = 0;

  for (let i = 0; i < length; i++) {
    currGain1 = Math.max(0, currGain1 + nums2[i] - nums1[i]);
    currGain2 = Math.max(0, currGain2 + nums1[i] - nums2[i]);
    maxGain1 = Math.max(maxGain1, currGain1);
    maxGain2 = Math.max(maxGain2, currGain2);
  }

  return Math.max(sum1 + maxGain1, sum2 + maxGain2);
};
