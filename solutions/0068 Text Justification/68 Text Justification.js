/**
 * @desc see:https://leetcode.com/problems/text-justification/description/
 */

/**
 * @param {string[]} words
 * @param {number} maxWidth
 * @return {string[]}
 */
var fullJustify = function (words, maxWidth) {
  const result = [];
  let i = 0;
  while (i < words.length) {
    let j = i, lineLen = 0;
    while (j < words.length && lineLen + words[j].length + (j - i) <= maxWidth) lineLen += words[j++].length;
    const gaps = j - i - 1;
    let line = '';
    if (j === words.length || gaps === 0) {
      line = words.slice(i, j).join(' ');
      line += ' '.repeat(maxWidth - line.length);
    } else {
      const space = Math.floor((maxWidth - lineLen) / gaps), extra = (maxWidth - lineLen) % gaps;
      for (let k = i; k < j; k++) {
        line += words[k];
        if (k < j - 1) line += ' '.repeat(space + (k - i < extra ? 1 : 0));
      }
    }
    result.push(line);
    i = j;
  }
  return result;
};
