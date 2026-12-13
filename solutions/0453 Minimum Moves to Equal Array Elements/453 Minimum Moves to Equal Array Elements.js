/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves = function (nums) {
  let min = Infinity, sum = 0;
  for (const num of nums) {
    sum += num;
    if (num < min) min = num;
  }
  return sum - min * nums.length;
};
