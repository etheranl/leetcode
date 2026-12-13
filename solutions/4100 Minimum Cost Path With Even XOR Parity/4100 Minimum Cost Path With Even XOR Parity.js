/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
var minActivationCost = function(edges, values) {
  function parity(x) {
    x ^= x >>> 16;
    x ^= x >>> 8;
    x ^= x >>> 4;
    x ^= x >>> 2;
    x ^= x >>> 1;
    return x & 1;
  }

  const n = values.length;
  const mn = new Float64Array(n).fill(Infinity);
  let result = Infinity;

  for (let k = 0; k < edges.length; k++) {
    let u = edges[k][0], v = edges[k][1];
    const c = edges[k][2];
    const i = parity(values[u]), j = parity(values[v]);
    if (i === j) {
      if (c < result) result = c;
      continue;
    }
    if (i > j) {
      const tmp = u; u = v; v = tmp;
    }
    if (mn[u] + c < result) result = mn[u] + c;
    if (c < mn[u]) mn[u] = c;
  }
  return result === Infinity ? -1 : result;
};
