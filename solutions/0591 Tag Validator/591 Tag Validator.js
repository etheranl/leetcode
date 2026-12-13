/**
 * @desc see:https://leetcode.com/problems/tag-validator/description/
 */

/**
 * @param {string} code
 * @return {boolean}
 */
var isValid = function (code) {
  const stack = [];
  let i = 0;
  while (i < code.length) {
    if (i > 0 && !stack.length) return false;
    if (code.startsWith('<![CDATA[', i)) {
      const end = code.indexOf(']]>', i + 9);
      if (end < 0 || !stack.length) return false;
      i = end + 3;
    } else if (code.startsWith('</', i)) {
      const end = code.indexOf('>', i + 2);
      if (end < 0 || !stack.length || stack.pop() !== code.slice(i + 2, end)) return false;
      i = end + 1;
    } else if (code[i] === '<') {
      const end = code.indexOf('>', i + 1);
      if (end < 0 || !/^[A-Z]{1,9}$/.test(code.slice(i + 1, end))) return false;
      stack.push(code.slice(i + 1, end));
      i = end + 1;
    } else {
      if (!stack.length) return false;
      i++;
    }
  }
  return !stack.length;
};
