/**
 * @desc see:https://leetcode.com/problems/convert-a-number-to-hexadecimal/description/
 */

/**
 * @param {number} num
 * @return {string}
 */
var toHex = function (num) {
  return (num >>> 0).toString(16);
};
