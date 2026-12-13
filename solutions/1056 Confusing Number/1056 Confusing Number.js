/**
 * @desc see:https://leetcode.com/problems/confusing-number/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var confusingNumber = function(n) {
  const rotationMap = { '0': '0', '1': '1', '6': '9', '8': '8', '9': '6' };
  const digits = n.toString();

  let rotated = '';
  for (let i = digits.length - 1; i >= 0; i--) {
    if (!(digits[i] in rotationMap)) {
      return false;
    }
    rotated += rotationMap[digits[i]];
  }

  return parseInt(rotated, 10) !== n;
};
