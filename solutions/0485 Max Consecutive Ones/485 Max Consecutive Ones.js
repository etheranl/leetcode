/**
 * @desc see:https://leetcode.com/problems/max-consecutive-ones/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function (nums) {
  let best = 0, run = 0;
  for (const num of nums) {
    run = num ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
};
