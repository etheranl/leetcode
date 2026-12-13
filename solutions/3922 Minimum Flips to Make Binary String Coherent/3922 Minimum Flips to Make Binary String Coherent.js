/**
 * @desc see:https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minFlips = function(s) {
  const n = s.length;
  let cnt0 = 0;
  for (let i = 0; i < n; i++) {
    if (s.charCodeAt(i) === 48) cnt0++;
  }
  const cnt1 = n - cnt0;
  const ends = (s.charCodeAt(0) === 49 ? 1 : 0) + (s.charCodeAt(n - 1) === 49 ? 1 : 0);
  return Math.min(cnt0, Math.max(cnt1 - 1, 0), Math.max(cnt1 - ends, 0));
};
