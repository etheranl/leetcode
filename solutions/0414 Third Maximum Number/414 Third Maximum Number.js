/**
 * @desc see:https://leetcode.com/problems/third-maximum-number/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var thirdMax = function (nums) {
  let a = -Infinity, b = -Infinity, c = -Infinity;
  for (const num of nums) {
    if (num === a || num === b || num === c) continue;
    if (num > a) [a, b, c] = [num, a, b];
    else if (num > b) [b, c] = [num, b];
    else if (num > c) c = num;
  }
  return c === -Infinity ? a : c;
};
