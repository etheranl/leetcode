/**
 * @desc see:https://leetcode.com/problems/word-break-ii/description/
 */

/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {string[]}
 */
var wordBreak = function (s, wordDict) {
  const words = new Set(wordDict), memo = new Map();
  const build = (start) => {
    if (start === s.length) return [''];
    if (memo.has(start)) return memo.get(start);
    const sentences = [];
    for (let end = start + 1; end <= s.length; end++) {
      const word = s.slice(start, end);
      if (!words.has(word)) continue;
      for (const rest of build(end)) sentences.push(rest ? word + ' ' + rest : word);
    }
    memo.set(start, sentences);
    return sentences;
  };
  return build(0);
};
