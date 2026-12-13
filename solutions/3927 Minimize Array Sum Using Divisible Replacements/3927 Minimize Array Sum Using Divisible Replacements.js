/**
 * @desc see:https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minArraySum = function(nums) {
  let mx = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  const lookup = new Int32Array(mx + 1);
  for (let i = 0; i < nums.length; i++) {
    lookup[nums[i]] = nums[i];
  }
  for (let i = 1; i <= mx; i++) {
    if (lookup[i] !== i) continue;
    for (let j = i + i; j <= mx; j += i) {
      if (lookup[j] === j) lookup[j] = i;
    }
  }
  let result = 0;
  for (let i = 0; i < nums.length; i++) {
    result += lookup[nums[i]];
  }
  return result;
};
