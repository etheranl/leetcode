/**
 * @desc see:https://leetcode.com/problems/add-binary/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @return {string}
 */
var addBinary = function (a, b) {
  let i = a.length - 1, j = b.length - 1, carry = 0;
  const digits = [];
  while (i >= 0 || j >= 0 || carry) {
    const sum = (i >= 0 ? a.charCodeAt(i--) - 48 : 0) + (j >= 0 ? b.charCodeAt(j--) - 48 : 0) + carry;
    digits.push(sum & 1);
    carry = sum >> 1;
  }
  return digits.reverse().join('');
};
