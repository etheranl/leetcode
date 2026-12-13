/**
 * @desc see:https://leetcode.com/problems/split-array-largest-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var splitArray = function (nums, k) {
  let lo = Math.max(...nums), hi = nums.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let parts = 1, sum = 0;
    for (const num of nums) {
      if (sum + num > mid) {
        parts++;
        sum = 0;
      }
      sum += num;
    }
    if (parts <= k) hi = mid; else lo = mid + 1;
  }
  return lo;
};
