/**
 * @desc see:https://leetcode.com/problems/palindrome-partitioning-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minCut = function (s) {
  const n = s.length;
  const cut = Array.from({ length: n + 1 }, (_, i) => i - 1);
  for (let center = 0; center < n; center++) {
    for (let l = center, r = center; l >= 0 && r < n && s[l] === s[r]; l--, r++) cut[r + 1] = Math.min(cut[r + 1], cut[l] + 1);
    for (let l = center, r = center + 1; l >= 0 && r < n && s[l] === s[r]; l--, r++) cut[r + 1] = Math.min(cut[r + 1], cut[l] + 1);
  }
  return cut[n];
};
