/**
 * @desc see:https://leetcode.com/problems/add-strings/description/
 */

/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var addStrings = function (num1, num2) {
  let i = num1.length - 1, j = num2.length - 1, carry = 0;
  const digits = [];
  while (i >= 0 || j >= 0 || carry) {
    const sum = (i >= 0 ? num1.charCodeAt(i--) - 48 : 0) + (j >= 0 ? num2.charCodeAt(j--) - 48 : 0) + carry;
    digits.push(sum % 10);
    carry = Math.floor(sum / 10);
  }
  return digits.reverse().join('');
};
