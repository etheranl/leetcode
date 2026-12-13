/**
 * @desc see:https://leetcode.com/problems/repeated-dna-sequences/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var findRepeatedDnaSequences = function (s) {
  const seen = new Set(), repeated = new Set();
  for (let i = 0; i + 10 <= s.length; i++) {
    const sub = s.slice(i, i + 10);
    if (seen.has(sub)) repeated.add(sub);
    else seen.add(sub);
  }
  return [...repeated];
};
