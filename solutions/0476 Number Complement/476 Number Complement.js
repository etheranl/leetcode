/**
 * @desc see:https://leetcode.com/problems/number-complement/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
var findComplement = function (num) {
  let mask = 1;
  while (mask <= num) mask *= 2;
  return mask - 1 - num;
};
