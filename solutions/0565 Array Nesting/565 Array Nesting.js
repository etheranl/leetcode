/**
 * @desc see:https://leetcode.com/problems/array-nesting/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var arrayNesting = function (nums) {
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    let length = 0;
    for (let j = i; nums[j] !== -1;) {
      const next = nums[j];
      nums[j] = -1;
      j = next;
      length++;
    }
    best = Math.max(best, length);
  }
  return best;
};
