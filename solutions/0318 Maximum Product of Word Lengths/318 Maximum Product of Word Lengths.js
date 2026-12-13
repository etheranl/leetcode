/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-word-lengths/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
var maxProduct = function (words) {
  const masks = words.map((word) => {
    let mask = 0;
    for (let i = 0; i < word.length; i++) mask |= 1 << (word.charCodeAt(i) - 97);
    return mask;
  });
  let best = 0;
  for (let i = 0; i < words.length; i++) {
    for (let j = i + 1; j < words.length; j++) {
      if ((masks[i] & masks[j]) === 0) best = Math.max(best, words[i].length * words[j].length);
    }
  }
  return best;
};
