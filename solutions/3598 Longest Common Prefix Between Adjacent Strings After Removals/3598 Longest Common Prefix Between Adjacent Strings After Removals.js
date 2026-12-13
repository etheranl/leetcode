/**
 * @desc see:https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/description/
 */

/**
 * @param {string[]} words
 * @return {number[]}
 */
var longestCommonPrefix = function(words) {
  const n = words.length;
  const ans = new Array(n).fill(0);
  if (n <= 2) return ans;

  const lcp = (a, b) => {
    const len = a.length < b.length ? a.length : b.length;
    let k = 0;
    while (k < len && a.charCodeAt(k) === b.charCodeAt(k)) k++;
    return k;
  };

  const adj = new Int32Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    adj[i] = lcp(words[i], words[i + 1]);
  }

  const pref = new Int32Array(n - 1);
  pref[0] = adj[0];
  for (let i = 1; i < n - 1; i++) {
    pref[i] = adj[i] > pref[i - 1] ? adj[i] : pref[i - 1];
  }

  const suff = new Int32Array(n - 1);
  suff[n - 2] = adj[n - 2];
  for (let i = n - 3; i >= 0; i--) {
    suff[i] = adj[i] > suff[i + 1] ? adj[i] : suff[i + 1];
  }

  for (let i = 0; i < n; i++) {
    let best = 0;
    if (i >= 2 && pref[i - 2] > best) best = pref[i - 2];
    if (i <= n - 3 && suff[i + 1] > best) best = suff[i + 1];
    if (i > 0 && i < n - 1) {
      const c = lcp(words[i - 1], words[i + 1]);
      if (c > best) best = c;
    }
    ans[i] = best;
  }
  return ans;
};
