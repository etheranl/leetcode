/**
 * @desc see:https://leetcode.com/problems/generate-parentheses/description/
 */

/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function (n) {
  const result = [];
  const build = (cur, open, close) => {
    if (cur.length === 2 * n) {
      result.push(cur);
      return;
    }
    if (open < n) build(cur + '(', open + 1, close);
    if (close < open) build(cur + ')', open, close + 1);
  };
  build('', 0, 0);
  return result;
};
