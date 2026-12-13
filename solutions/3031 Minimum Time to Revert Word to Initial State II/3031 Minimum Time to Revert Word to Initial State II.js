/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var minimumTimeToInitialState = function(word, k) {
  const n = word.length;
  const z = new Int32Array(n);
  for (let i = 1, l = 0, r = 0; i < n; i++) {
    if (i <= r && z[i - l] < r - i + 1) {
      z[i] = z[i - l];
    } else {
      let zi = Math.max(0, r - i + 1);
      while (
        i + zi < n &&
        word.charCodeAt(zi) === word.charCodeAt(i + zi)
      ) {
        zi++;
      }
      z[i] = zi;
    }
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
    if (i % k === 0 && z[i] >= n - i) {
      return i / k;
    }
  }
  return Math.ceil(n / k);
};
