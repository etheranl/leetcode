/**
 * @desc see:https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/description/
 */

/**
 * @param {string} s
 * @param {string} pattern
 * @return {number}
 */
var minStartingIndex = function(s, pattern) {
  function zFunction(str) {
    const len = str.length;
    const z = new Int32Array(len);
    for (let i = 1, l = 0, r = 0; i < len; i++) {
      if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
      while (i + z[i] < len && str.charCodeAt(z[i]) === str.charCodeAt(i + z[i])) {
        z[i]++;
      }
      if (i + z[i] - 1 > r) {
        l = i;
        r = i + z[i] - 1;
      }
    }
    return z;
  }

  const n = s.length;
  const m = pattern.length;
  const revP = pattern.split('').reverse().join('');
  const revS = s.split('').reverse().join('');
  const z1 = zFunction(pattern + s);
  const z2 = zFunction(revP + revS);

  for (let i = 0; i <= n - m; i++) {
    if (z1[m + i] + 1 + z2[n - i] >= m) {
      return i;
    }
  }
  return -1;
};
