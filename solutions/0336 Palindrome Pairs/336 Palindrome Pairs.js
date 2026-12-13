/**
 * @desc see:https://leetcode.com/problems/palindrome-pairs/description/
 */

/**
 * @param {string[]} words
 * @return {number[][]}
 */
var palindromePairs = function (words) {
  const index = new Map();
  words.forEach((word, i) => index.set(word.split('').reverse().join(''), i));
  const isPal = (word, l, r) => {
    while (l < r) if (word[l++] !== word[r--]) return false;
    return true;
  };
  const result = [];
  words.forEach((word, i) => {
    for (let cut = 0; cut <= word.length; cut++) {
      if (isPal(word, 0, cut - 1)) {
        const j = index.get(word.slice(cut));
        if (j !== undefined && j !== i) result.push([j, i]);
      }
      if (cut < word.length && isPal(word, cut, word.length - 1)) {
        const j = index.get(word.slice(0, cut));
        if (j !== undefined && j !== i) result.push([i, j]);
      }
    }
  });
  return result;
};
