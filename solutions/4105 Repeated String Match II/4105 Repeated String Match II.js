/**
 * @desc see:https://leetcode.com/problems/repeated-string-match-ii/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @param {number} x
 * @param {number} y
 * @return {boolean}
 */
var repeatedStringMatch = function(a, b, x, y) {
  function gcd(p, q) {
    while (q !== 0) {
      const t = p % q;
      p = q;
      q = t;
    }
    return p;
  }

  const n = a.length, m = b.length;
  const g = gcd(n, m);
  const totalA = n * x;
  const totalB = m * y;
  if (totalA < totalB) return false;

  const l = Math.min(totalB, n + m - g);
  const cnt = Math.min(l === n + m - g ? g : n, totalA - totalB + 1);
  const textLen = l + cnt - 1;

  const pat = new Uint16Array(l);
  for (let i = 0; i < l; i++) pat[i] = b.charCodeAt(i % m);

  const lps = new Int32Array(l).fill(-1);
  for (let i = 1, j = -1; i < l; i++) {
    while (j >= 0 && pat[j + 1] !== pat[i]) j = lps[j];
    if (pat[j + 1] === pat[i]) j++;
    lps[i] = j;
  }

  for (let i = 0, j = -1; i < textLen; i++) {
    const ch = a.charCodeAt(i % n);
    while (j >= 0 && pat[j + 1] !== ch) j = lps[j];
    if (pat[j + 1] === ch) j++;
    if (j + 1 === l) return true;
  }
  return false;
};
