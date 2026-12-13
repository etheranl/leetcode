/**
 * @desc see:https://leetcode.com/problems/smallest-balanced-split-queries/description/
 */

/**
 * @param {string} s
 * @param {string[]} queries
 * @return {number[]}
 */
var balancedSplits = function(s, queries) {
  const n = s.length;
  const first = new Int32Array(26).fill(-1);
  const last = new Int32Array(26).fill(-1);
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    if (first[c] === -1) first[c] = i;
    last[c] = i;
  }

  const cache = new Int32Array(26 * 26).fill(-2);
  const events = new Int32Array(52);
  const ans = new Array(queries.length);

  for (let q = 0; q < queries.length; q++) {
    const c = queries[q].charCodeAt(0) - 97;
    const d = queries[q].charCodeAt(1) - 97;
    const key = c * 26 + d;
    let res = cache[key];
    if (res === -2) {
      let m = 0;
      for (let ch = c; ch <= d; ch++) {
        if (first[ch] !== -1) {
          events[m++] = first[ch];
          events[m++] = last[ch];
        }
      }
      if (m === 0) {
        res = 0;
      } else {
        const sub = events.subarray(0, m);
        sub.sort();
        const k = m >> 1;
        res = sub[k - 1] < sub[k] ? sub[k - 1] : -1;
      }
      cache[key] = res;
    }
    ans[q] = res;
  }
  return ans;
};
