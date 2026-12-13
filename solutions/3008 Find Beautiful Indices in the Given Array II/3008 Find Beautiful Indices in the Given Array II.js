/**
 * @desc see:https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/description/
 */

/**
 * @param {string} s
 * @param {string} a
 * @param {string} b
 * @param {number} k
 * @return {number[]}
 */
var beautifulIndices = function(s, a, b, k) {
  const kmp = (text, pat) => {
    const m = pat.length;
    const pi = new Int32Array(m);
    for (let i = 1, j = 0; i < m; i++) {
      while (j > 0 && pat.charCodeAt(i) !== pat.charCodeAt(j)) j = pi[j - 1];
      if (pat.charCodeAt(i) === pat.charCodeAt(j)) j++;
      pi[i] = j;
    }
    const pos = [];
    for (let i = 0, j = 0; i < text.length; i++) {
      while (j > 0 && text.charCodeAt(i) !== pat.charCodeAt(j)) j = pi[j - 1];
      if (text.charCodeAt(i) === pat.charCodeAt(j)) j++;
      if (j === m) {
        pos.push(i - m + 1);
        j = pi[j - 1];
      }
    }
    return pos;
  };

  const posA = kmp(s, a);
  const posB = kmp(s, b);
  const res = [];
  let j = 0;
  for (const i of posA) {
    while (j < posB.length && posB[j] < i - k) j++;
    if (j < posB.length && posB[j] <= i + k) {
      res.push(i);
    }
  }
  return res;
};
