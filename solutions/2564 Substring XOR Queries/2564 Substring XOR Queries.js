/**
 * @desc see:https://leetcode.com/problems/substring-xor-queries/description/
 */

/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[][]}
 */
var substringXorQueries = function(s, queries) {
  const firstPos = new Map();
  const n = s.length;
  for (let i = 0; i < n; i++) {
    let x = 0;
    const end = Math.min(n, i + 30);
    for (let j = i; j < end; j++) {
      x = (x << 1) | (s.charCodeAt(j) - 48);
      if (!firstPos.has(x)) {
        firstPos.set(x, [i, j]);
      }
      if (x === 0) break;
    }
  }
  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const p = firstPos.get(queries[i][0] ^ queries[i][1]);
    ans[i] = p ? [p[0], p[1]] : [-1, -1];
  }
  return ans;
};
