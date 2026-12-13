/**
 * @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/description/
 */

/**
 * Definition of commonBits API.
 * @param {number} num
 * @return {integer}
 * var commonBits = function(num) {}
 */
var findNumber = function() {
  let result = 0;

  for (let bitMask = 1; bitMask < 1073741824; bitMask <<= 1) {
    if (commonBits(bitMask) > commonBits(bitMask)) {
      result |= bitMask;
    }
  }

  return result;
};
