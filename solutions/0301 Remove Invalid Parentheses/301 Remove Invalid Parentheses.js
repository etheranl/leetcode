/**
 * @desc see:https://leetcode.com/problems/remove-invalid-parentheses/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var removeInvalidParentheses = function (s) {
  let removeL = 0, removeR = 0;
  for (const ch of s) {
    if (ch === '(') removeL++;
    else if (ch === ')') {
      if (removeL > 0) removeL--; else removeR++;
    }
  }
  const result = new Set();
  const dfs = (index, built, open, l, r) => {
    if (index === s.length) {
      if (open === 0 && l === 0 && r === 0) result.add(built);
      return;
    }
    const ch = s[index];
    if (ch === '(') {
      if (l > 0) dfs(index + 1, built, open, l - 1, r);
      dfs(index + 1, built + ch, open + 1, l, r);
    } else if (ch === ')') {
      if (r > 0) dfs(index + 1, built, open, l, r - 1);
      if (open > 0) dfs(index + 1, built + ch, open - 1, l, r);
    } else dfs(index + 1, built + ch, open, l, r);
  };
  dfs(0, '', 0, removeL, removeR);
  return [...result];
};
