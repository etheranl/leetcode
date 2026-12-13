/**
 * @desc see:https://leetcode.com/problems/ternary-expression-parser/description/
 */

/**
 * @param {string} expression
 * @return {string}
 */
var parseTernary = function(expression) {
  const stack = [];

  for (let i = expression.length - 1; i >= 0; i--) {
    const char = expression[i];
    if (char !== ':' && char !== '?') {
      stack.push(char);
    } else if (char === '?') {
      const condition = expression[i - 1];
      const trueValue = stack.pop();
      const falseValue = stack.pop();
      stack.push(condition === 'T' ? trueValue : falseValue);
      i--;
    }
  }

  return stack[0];
};
