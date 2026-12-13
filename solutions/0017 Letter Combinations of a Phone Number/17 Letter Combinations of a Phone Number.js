/**
 * @desc see:https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/
 */

/**
 * @param {string} digits
 * @return {string[]}
 */
var letterCombinations = function (digits) {
  if (!digits) return [];
  const letters = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];
  let result = [''];
  for (const d of digits) {
    const next = [];
    for (const prefix of result) for (const ch of letters[d]) next.push(prefix + ch);
    result = next;
  }
  return result;
};
