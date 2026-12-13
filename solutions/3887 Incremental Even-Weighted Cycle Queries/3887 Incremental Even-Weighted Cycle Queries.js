/**
 * @desc see:https://leetcode.com/problems/incremental-even-weighted-cycle-queries/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var numberOfEdgesAdded = function(n, edges) {
  const parent = new Int32Array(n);
  const rank = new Int32Array(n);
  const parity = new Uint8Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  const stack = [];

  const find = (x) => {
    while (parent[x] !== x) {
      stack.push(x);
      x = parent[x];
    }
    let acc = 0;
    while (stack.length > 0) {
      const u = stack.pop();
      acc ^= parity[u];
      parity[u] = acc;
      parent[u] = x;
    }
    return x;
  };

  let ans = 0;
  for (const [u, v, w] of edges) {
    let ru = find(u);
    let rv = find(v);
    const diff = parity[u] ^ parity[v] ^ w;
    if (ru === rv) {
      if (diff === 0) ans++;
    } else {
      if (rank[ru] > rank[rv]) {
        const tmp = ru;
        ru = rv;
        rv = tmp;
      } else if (rank[ru] === rank[rv]) {
        rank[rv]++;
      }
      parent[ru] = rv;
      parity[ru] = diff;
      ans++;
    }
  }
  return ans;
};
