/**
 * @desc see:https://leetcode.com/problems/number-of-1-bits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var hammingWeight = function (n) {
  let count = 0;
  while (n) {
    n &= n - 1;
    count++;
  }
  return count;
};
