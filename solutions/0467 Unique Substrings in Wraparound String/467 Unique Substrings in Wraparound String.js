/**
 * @desc see:https://leetcode.com/problems/unique-substrings-in-wraparound-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var findSubstringInWraproundString = function (s) {
  const best = new Array(26).fill(0);
  let run = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = s.charCodeAt(i) - 97;
    run = i > 0 && (cur - (s.charCodeAt(i - 1) - 97) + 26) % 26 === 1 ? run + 1 : 1;
    best[cur] = Math.max(best[cur], run);
  }
  return best.reduce((a, b) => a + b, 0);
};
