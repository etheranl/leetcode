/**
 * @desc see:https://leetcode.com/problems/remove-duplicate-letters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var removeDuplicateLetters = function (s) {
  const last = {}, inStack = new Set(), stack = [];
  for (let i = 0; i < s.length; i++) last[s[i]] = i;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStack.has(ch)) continue;
    while (stack.length && stack[stack.length - 1] > ch && last[stack[stack.length - 1]] > i) inStack.delete(stack.pop());
    stack.push(ch);
    inStack.add(ch);
  }
  return stack.join('');
};
