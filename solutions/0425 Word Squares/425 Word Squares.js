/**
 * @desc see:https://leetcode.com/problems/word-squares/description/
 */

/**
 * @param {string[]} words
 * @return {string[][]}
 */
var wordSquares = function(words) {
  const result = [];
  const prefixMap = new Map();
  const wordLength = words[0].length;

  for (const word of words) {
    for (let i = 0; i < word.length; i++) {
      const prefix = word.slice(0, i);
      if (!prefixMap.has(prefix)) {
        prefixMap.set(prefix, []);
      }
      prefixMap.get(prefix).push(word);
    }
  }

  function buildSquare(currentSquare) {
    if (currentSquare.length === wordLength) {
      result.push([...currentSquare]);
      return;
    }

    const prefix = currentSquare
      .map(word => word[currentSquare.length])
      .join('');

    const candidates = prefixMap.get(prefix) || [];
    for (const candidate of candidates) {
      currentSquare.push(candidate);
      buildSquare(currentSquare);
      currentSquare.pop();
    }
  }

  for (const word of words) {
    buildSquare([word]);
  }

  return result;
};
