/**
 * @desc see:https://leetcode.com/problems/rotate-function/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxRotateFunction = function (nums) {
  const n = nums.length;
  let sum = 0, f = 0;
  for (let i = 0; i < n; i++) {
    sum += nums[i];
    f += i * nums[i];
  }
  let best = f;
  for (let k = 1; k < n; k++) {
    f += sum - n * nums[n - k];
    best = Math.max(best, f);
  }
  return best;
};
