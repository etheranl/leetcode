/**
 * @desc see:https://leetcode.com/problems/keyboard-row/description/
 */

/**
 * @param {string[]} words
 * @return {string[]}
 */
var findWords = function (words) {
  const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  const rowOf = (ch) => rows.findIndex((row) => row.includes(ch));
  return words.filter((word) => {
    const lower = word.toLowerCase(), row = rowOf(lower[0]);
    return [...lower].every((ch) => rowOf(ch) === row);
  });
};
