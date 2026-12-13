/**
 * @desc see:https://leetcode.com/problems/last-remaining-integer-after-alternating-deletion-operations/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var lastInteger = function(n) {
  return Number((BigInt(n - 1) & 0xAAAAAAAAAAAAAn) + 1n);
};
