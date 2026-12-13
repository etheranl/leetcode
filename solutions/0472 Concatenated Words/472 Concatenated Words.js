/**
 * @desc see:https://leetcode.com/problems/concatenated-words/description/
 */

/**
 * @param {string[]} words
 * @return {string[]}
 */
var findAllConcatenatedWordsInADict = function (words) {
  const dict = new Set(words), result = [];
  const canForm = (word) => {
    const n = word.length, dp = new Array(n + 1).fill(false);
    dp[0] = true;
    for (let i = 1; i <= n; i++) {
      for (let j = i === n ? 1 : 0; j < i; j++) {
        if (dp[j] && dict.has(word.slice(j, i))) {
          dp[i] = true;
          break;
        }
      }
    }
    return dp[n];
  };
  for (const word of words) if (word && canForm(word)) result.push(word);
  return result;
};
