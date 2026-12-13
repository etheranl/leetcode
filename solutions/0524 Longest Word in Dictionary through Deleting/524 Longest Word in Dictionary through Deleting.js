/**
 * @desc see:https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/description/
 */

/**
 * @param {string} s
 * @param {string[]} dictionary
 * @return {string}
 */
var findLongestWord = function (s, dictionary) {
  let best = '';
  for (const word of dictionary) {
    if (word.length < best.length || (word.length === best.length && word >= best)) continue;
    let i = 0;
    for (let j = 0; j < s.length && i < word.length; j++) if (word[i] === s[j]) i++;
    if (i === word.length) best = word;
  }
  return best;
};
