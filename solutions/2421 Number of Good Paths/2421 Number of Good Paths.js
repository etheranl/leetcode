/**
 * @desc see:https://leetcode.com/problems/number-of-good-paths/description/
 */

/**
 * @param {number[]} vals
 * @param {number[][]} edges
 * @return {number}
 */
var numberOfGoodPaths = function(vals, edges) {
  const n = vals.length;
  const graph = Array.from({length: n}, () => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const parent = new Array(n).fill(-1);
  const rank = new Array(n).fill(0);
  function find(x) {
    if (parent[x] === -1) return x;
    return parent[x] = find(parent[x]);
  }

  function union(x, y) {
    let px = find(x);
    let py = find(y);
    if (px === py) return;
    if (rank[px] < rank[py]) [px, py] = [py, px];
    parent[py] = px;
    if (rank[px] === rank[py]) rank[px]++;
  }

  const valueGroups = new Map();
  for (let i = 0; i < n; i++) {
    if (!valueGroups.has(vals[i])) {
      valueGroups.set(vals[i], []);
    }
    valueGroups.get(vals[i]).push(i);
  }

  let result = 0;
  for (const value of [...valueGroups.keys()].sort((a, b) => a - b)) {
    const nodes = valueGroups.get(value);

    for (const node of nodes) {
      for (const neighbor of graph[node]) {
        if (vals[neighbor] <= value) {
          union(node, neighbor);
        }
      }
    }

    const groupCount = new Map();
    for (const node of nodes) {
      const root = find(node);
      groupCount.set(root, (groupCount.get(root) || 0) + 1);
    }

    for (const count of groupCount.values()) {
      result += (count * (count + 1)) / 2;
    }
  }

  return result;
};
