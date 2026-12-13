/**
 * @desc see:https://leetcode.com/problems/number-of-perfect-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var perfectPairs = function(nums) {
  const n = nums.length;
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = nums[i] < 0 ? -nums[i] : nums[i];
  }
  arr.sort();

  let result = 0;
  let left = 0;
  for (let right = 0; right < n; right++) {
    while (arr[right] > 2 * arr[left]) left++;
    result += right - left;
  }
  return result;
};
