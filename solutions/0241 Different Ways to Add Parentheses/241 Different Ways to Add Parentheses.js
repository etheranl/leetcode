/**
 * @desc see:https://leetcode.com/problems/different-ways-to-add-parentheses/description/
 */

/**
 * @param {string} expression
 * @return {number[]}
 */
var diffWaysToCompute = function (expression) {
  const memo = new Map();
  const compute = (expr) => {
    if (memo.has(expr)) return memo.get(expr);
    const results = [];
    for (let i = 0; i < expr.length; i++) {
      const op = expr[i];
      if (op !== '+' && op !== '-' && op !== '*') continue;
      for (const a of compute(expr.slice(0, i))) {
        for (const b of compute(expr.slice(i + 1))) results.push(op === '+' ? a + b : op === '-' ? a - b : a * b);
      }
    }
    if (!results.length) results.push(Number(expr));
    memo.set(expr, results);
    return results;
  };
  return compute(expression);
};
