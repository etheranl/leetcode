/**
 * @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
  let k = 0;
  for (const num of nums) if (k < 2 || nums[k - 2] !== num) nums[k++] = num;
  return k;
};
