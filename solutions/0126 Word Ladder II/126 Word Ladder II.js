/**
 * @desc see:https://leetcode.com/problems/word-ladder-ii/description/
 */

/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {string[][]}
 */
var findLadders = function (beginWord, endWord, wordList) {
  const words = new Set(wordList);
  if (!words.has(endWord)) return [];
  const parents = new Map();
  let level = new Set([beginWord]), found = false;
  while (level.size && !found) {
    const next = new Set();
    for (const word of level) words.delete(word);
    for (const word of level) {
      const chars = word.split('');
      for (let i = 0; i < chars.length; i++) {
        const original = chars[i];
        for (let c = 97; c <= 122; c++) {
          chars[i] = String.fromCharCode(c);
          const candidate = chars.join('');
          if (!words.has(candidate)) continue;
          if (candidate === endWord) found = true;
          next.add(candidate);
          if (!parents.has(candidate)) parents.set(candidate, []);
          parents.get(candidate).push(word);
        }
        chars[i] = original;
      }
    }
    level = next;
  }
  if (!found) return [];
  const result = [], path = [endWord];
  const backtrack = (word) => {
    if (word === beginWord) {
      result.push(path.slice().reverse());
      return;
    }
    for (const parent of parents.get(word)) {
      path.push(parent);
      backtrack(parent);
      path.pop();
    }
  };
  backtrack(endWord);
  return result;
};
