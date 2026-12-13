/**
 * @desc see:https://leetcode.com/problems/short-encoding-of-words/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
var minimumLengthEncoding = function(words) {
  const uniqueWords = [...new Set(words)];
  const wordSet = new Set(uniqueWords);

  for (const word of uniqueWords) {
    for (let i = 1; i < word.length; i++) {
      const suffix = word.slice(i);
      wordSet.delete(suffix);
    }
  }

  let result = 0;
  for (const word of wordSet) {
    result += word.length + 1;
  }

  return result;
};
