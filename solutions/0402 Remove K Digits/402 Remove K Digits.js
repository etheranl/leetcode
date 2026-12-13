/**
 * @desc see:https://leetcode.com/problems/remove-k-digits/description/
 */

/**
 * @param {string} num
 * @param {number} k
 * @return {string}
 */
var removeKdigits = function (num, k) {
  const stack = [];
  for (const digit of num) {
    while (k > 0 && stack.length && stack[stack.length - 1] > digit) {
      stack.pop();
      k--;
    }
    stack.push(digit);
  }
  return stack.slice(0, stack.length - k).join('').replace(/^0+/, '') || '0';
};
