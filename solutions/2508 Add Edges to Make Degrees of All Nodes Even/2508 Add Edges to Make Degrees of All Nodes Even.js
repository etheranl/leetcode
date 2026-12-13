/**
 * @desc see:https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {boolean}
 */
var isPossible = function(n, edges) {
  const deg = new Int32Array(n + 1);
  for (const [a, b] of edges) {
    deg[a]++;
    deg[b]++;
  }
  const odd = [];
  for (let i = 1; i <= n; i++) {
    if (deg[i] & 1) odd.push(i);
  }
  if (odd.length === 0) return true;
  if (odd.length !== 2 && odd.length !== 4) return false;

  const adj = new Map();
  for (const u of odd) adj.set(u, new Set());
  for (const [a, b] of edges) {
    if (adj.has(a)) adj.get(a).add(b);
    if (adj.has(b)) adj.get(b).add(a);
  }

  if (odd.length === 2) {
    const [a, b] = odd;
    const setA = adj.get(a);
    const setB = adj.get(b);
    if (!setA.has(b)) return true;
    for (let c = 1; c <= n; c++) {
      if (c !== a && c !== b && !setA.has(c) && !setB.has(c)) {
        return true;
      }
    }
    return false;
  }

  const [a, b, c, d] = odd;
  const has = (u, v) => adj.get(u).has(v);
  return (
    (!has(a, b) && !has(c, d)) ||
    (!has(a, c) && !has(b, d)) ||
    (!has(a, d) && !has(b, c))
  );
};
