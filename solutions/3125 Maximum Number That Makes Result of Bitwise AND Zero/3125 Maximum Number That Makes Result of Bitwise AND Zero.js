/**
 * @desc see:https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var maxNumber = function(n) {
  let bit = 1;

  while (bit <= n) {
    bit *= 2;
  }

  return bit / 2 - 1;
};
