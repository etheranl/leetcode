/**
 * @desc see:https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
var longestBeautifulSubstring = function(word) {
  let result = 0;
  let start = 0;
  let vowelCount = 1;

  for (let i = 1; i < word.length; i++) {
    if (word[i] < word[i - 1]) {
      start = i;
      vowelCount = 1;
    } else if (word[i] > word[i - 1]) {
      vowelCount++;
    }

    if (vowelCount === 5) {
      result = Math.max(result, i - start + 1);
    }
  }

  return result;
};
