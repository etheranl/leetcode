/**
 * @desc see:https://leetcode.com/problems/print-words-vertically/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var printVertically = function(s) {
  const result = [];
  s.split(/\s+/).forEach((word, i) => word.split('').forEach((letter, j) => {
    result[j] = result[j] || '';
    result[j] += letter.padStart(i - result[j].length + 1, ' ');
  }));
  return result;
};
