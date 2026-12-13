/**
 * @desc see:https://leetcode.com/problems/difference-between-maximum-and-minimum-price-sum/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} price
 * @return {number}
 */
var maxOutput = function(n, edges, price) {
  const g = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    g[a].push(b);
    g[b].push(a);
  }

  const order = new Int32Array(n);
  const parent = new Int32Array(n).fill(-1);
  let head = 0;
  let tail = 0;
  order[tail++] = 0;
  while (head < tail) {
    const u = order[head++];
    const p = parent[u];
    for (const v of g[u]) {
      if (v !== p) {
        parent[v] = u;
        order[tail++] = v;
      }
    }
  }

  const maxWith = new Float64Array(n);
  const maxWithout = new Float64Array(n);
  for (let i = 0; i < n; i++) maxWith[i] = price[i];

  let ans = 0;
  for (let k = n - 1; k >= 1; k--) {
    const j = order[k];
    const i = parent[j];
    const c = maxWith[j];
    const d = maxWithout[j];
    const cand1 = maxWith[i] + d;
    const cand2 = maxWithout[i] + c;
    if (cand1 > ans) ans = cand1;
    if (cand2 > ans) ans = cand2;
    if (price[i] + c > maxWith[i]) maxWith[i] = price[i] + c;
    if (price[i] + d > maxWithout[i]) maxWithout[i] = price[i] + d;
  }
  return ans;
};
