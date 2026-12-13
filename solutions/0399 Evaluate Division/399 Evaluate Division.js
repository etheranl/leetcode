/**
 * @desc see:https://leetcode.com/problems/evaluate-division/description/
 */

/**
 * @param {string[][]} equations
 * @param {number[]} values
 * @param {string[][]} queries
 * @return {number[]}
 */
var calcEquation = function (equations, values, queries) {
  const graph = new Map();
  equations.forEach(([a, b], i) => {
    if (!graph.has(a)) graph.set(a, []);
    if (!graph.has(b)) graph.set(b, []);
    graph.get(a).push([b, values[i]]);
    graph.get(b).push([a, 1 / values[i]]);
  });
  return queries.map(([from, to]) => {
    if (!graph.has(from) || !graph.has(to)) return -1;
    const seen = new Set([from]), stack = [[from, 1]];
    while (stack.length) {
      const [node, product] = stack.pop();
      if (node === to) return product;
      for (const [next, weight] of graph.get(node)) {
        if (seen.has(next)) continue;
        seen.add(next);
        stack.push([next, product * weight]);
      }
    }
    return -1;
  });
};
