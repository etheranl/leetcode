/**
 * @desc see:https://leetcode.com/problems/maximum-total-value-of-covered-indices/description/
 */

/**
 * @param {number[]} nums
 * @param {string} s
 * @return {number}
 */
var maxTotal = function(nums, s) {
  const n = nums.length;
  let result = 0;
  let i = 0;
  while (i < n) {
    if (s[i] === '0') {
      i++;
      continue;
    }
    let mn = i > 0 ? nums[i - 1] : 0;
    result += mn;
    let j = i;
    while (j < n && s[j] === '1') {
      result += nums[j];
      if (nums[j] < mn) mn = nums[j];
      j++;
    }
    result -= mn;
    i = j;
  }
  return result;
};
