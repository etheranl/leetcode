/**
 * @desc see:https://leetcode.com/problems/word-pattern/description/
 */

/**
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
var wordPattern = function (pattern, s) {
  const words = s.split(' ');
  if (words.length !== pattern.length) return false;
  const toWord = new Map(), toChar = new Map();
  for (let i = 0; i < words.length; i++) {
    const ch = pattern[i], word = words[i];
    if (toWord.has(ch) ? toWord.get(ch) !== word : toChar.has(word)) return false;
    toWord.set(ch, word);
    toChar.set(word, ch);
  }
  return true;
};
