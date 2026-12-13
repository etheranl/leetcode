/**
 * @desc see:https://leetcode.com/problems/substring-with-concatenation-of-all-words/description/
 */

/**
 * @param {string} s
 * @param {string[]} words
 * @return {number[]}
 */
var findSubstring = function (s, words) {
  const wordLen = words[0].length, count = words.length, result = [];
  const need = new Map();
  for (const w of words) need.set(w, (need.get(w) || 0) + 1);
  for (let offset = 0; offset < wordLen; offset++) {
    const seen = new Map();
    let left = offset, used = 0;
    for (let right = offset; right + wordLen <= s.length; right += wordLen) {
      const word = s.slice(right, right + wordLen);
      if (!need.has(word)) {
        seen.clear();
        used = 0;
        left = right + wordLen;
        continue;
      }
      seen.set(word, (seen.get(word) || 0) + 1);
      used++;
      while (seen.get(word) > need.get(word)) {
        const drop = s.slice(left, left + wordLen);
        seen.set(drop, seen.get(drop) - 1);
        used--;
        left += wordLen;
      }
      if (used === count) result.push(left);
    }
  }
  return result;
};
