/**
 * @desc see:https://leetcode.com/problems/minimize-or-of-remaining-elements-using-operations/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOrAfterOperations = function(nums, k) {
  let mask = 0;
  let ans = 0;
  for (let i = 29; i >= 0; i--) {
    const bit = 1 << i;
    const test = mask | bit;
    let cnt = 0;
    let val = 0;
    for (let j = 0; j < nums.length; j++) {
      val = val === 0 ? test & nums[j] : val & nums[j];
      if (val !== 0) cnt++;
    }
    if (cnt > k) {
      ans |= bit;
    } else {
      mask |= bit;
    }
  }
  return ans;
};
