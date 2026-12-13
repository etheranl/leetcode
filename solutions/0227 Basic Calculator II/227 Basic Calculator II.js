/**
 * @desc see:https://leetcode.com/problems/basic-calculator-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var calculate = function (s) {
  const stack = [];
  let num = 0, op = '+';
  for (let i = 0; i <= s.length; i++) {
    const ch = s[i];
    if (ch >= '0' && ch <= '9') {
      num = num * 10 + Number(ch);
      continue;
    }
    if (ch === ' ') continue;
    if (op === '+') stack.push(num);
    else if (op === '-') stack.push(-num);
    else if (op === '*') stack.push(stack.pop() * num);
    else stack.push(Math.trunc(stack.pop() / num));
    op = ch;
    num = 0;
  }
  return stack.reduce((a, b) => a + b, 0);
};
