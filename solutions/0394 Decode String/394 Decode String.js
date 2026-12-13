/**
 * @desc see:https://leetcode.com/problems/decode-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var decodeString = function (s) {
  const stack = [];
  let current = '', count = 0;
  for (const ch of s) {
    if (ch >= '0' && ch <= '9') count = count * 10 + Number(ch);
    else if (ch === '[') {
      stack.push([current, count]);
      current = '';
      count = 0;
    } else if (ch === ']') {
      const [prefix, times] = stack.pop();
      current = prefix + current.repeat(times);
    } else current += ch;
  }
  return current;
};
