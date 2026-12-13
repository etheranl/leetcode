/**
 * @desc see:https://leetcode.com/problems/make-the-string-great/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var makeGood = function(s) {
  const stack = [];

  for (const char of s) {
    const lastChar = stack[stack.length - 1];
    if (lastChar && ((char.toLowerCase() === lastChar.toLowerCase()) && (char !== lastChar))) {
      stack.pop();
    } else {
      stack.push(char);
    }
  }

  return stack.join('');
};
