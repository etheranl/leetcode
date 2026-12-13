/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} numsDivide
 * @return {number}
 */
var minOperations = function(nums, numsDivide) {
  const targetGcd = numsDivide.reduce(gcd);
  nums.sort((a, b) => a - b);

  for (let i = 0; i < nums.length; i++) {
    if (targetGcd % nums[i] === 0) {
      return i;
    }
  }

  return -1;

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }
};
