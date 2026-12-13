/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
  let maxVal = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  const bitLen = 32 - Math.clz32(maxVal);
  const size = 1 << bitLen;
  const dp = new Int32Array(size);
  for (let i = 0; i < nums.length; i++) {
    dp[nums[i]] = nums[i];
  }

  for (let i = 0; i < bitLen; i++) {
    const half = 1 << i;
    const step = half << 1;
    for (let j = 0; j < size; j += step) {
      for (let k = j; k < j + half; k++) {
        if (dp[k] > dp[k + half]) dp[k + half] = dp[k];
      }
    }
  }

  const fullMask = size - 1;
  let result = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const prod = x * dp[fullMask ^ x];
    if (prod > result) result = prod;
  }
  return result;
};
