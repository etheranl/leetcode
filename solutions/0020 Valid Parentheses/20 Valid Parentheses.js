/**
 * @desc see:https://leetcode.com/problems/valid-parentheses/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if (!pairs[ch]) stack.push(ch);
    else if (stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
};
