/**
 * @desc see:https://leetcode.com/problems/patching-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number}
 */
var minPatches = function (nums, n) {
  let reach = 1, i = 0, patches = 0;
  while (reach <= n) {
    if (i < nums.length && nums[i] <= reach) reach += nums[i++];
    else {
      reach += reach;
      patches++;
    }
  }
  return patches;
};
