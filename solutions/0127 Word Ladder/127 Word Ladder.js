/**
 * @desc see:https://leetcode.com/problems/word-ladder/description/
 */

/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {number}
 */
var ladderLength = function (beginWord, endWord, wordList) {
  const words = new Set(wordList);
  if (!words.has(endWord)) return 0;
  let level = [beginWord], steps = 1;
  while (level.length) {
    const next = [];
    for (const word of level) {
      if (word === endWord) return steps;
      const chars = word.split('');
      for (let i = 0; i < chars.length; i++) {
        const original = chars[i];
        for (let c = 97; c <= 122; c++) {
          chars[i] = String.fromCharCode(c);
          const candidate = chars.join('');
          if (words.has(candidate)) {
            words.delete(candidate);
            next.push(candidate);
          }
        }
        chars[i] = original;
      }
    }
    level = next;
    steps++;
  }
  return 0;
};
