/**
 * @desc see:https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var minOperationsQueries = function(n, edges, queries) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }

  const parent = new Array(n).fill(-1);
  const weightCount = new Array(n).fill().map(() => new Array(27).fill(0));
  const depth = new Array(n).fill(0);

  dfs(0, -1, 0);

  const result = [];
  for (const [u, v] of queries) {
    const ancestor = lca(u, v);
    const counts = Array(27).fill(0);
    for (let i = 1; i <= 26; i++) {
      counts[i] = weightCount[u][i] + weightCount[v][i] - 2 * weightCount[ancestor][i];
    }
    const total = depth[u] + depth[v] - 2 * depth[ancestor];
    const maxCount = Math.max(...counts);
    result.push(total - maxCount);
  }

  return result;

  function dfs(node, par, dep) {
    parent[node] = par;
    depth[node] = dep;
    for (const [next, w] of graph[node]) {
      if (next !== par) {
        weightCount[next] = [...weightCount[node]];
        weightCount[next][w]++;
        dfs(next, node, dep + 1);
      }
    }
  }
  function lca(u, v) {
    if (depth[u] < depth[v]) [u, v] = [v, u];
    while (depth[u] > depth[v]) u = parent[u];
    while (u !== v) {
      u = parent[u];
      v = parent[v];
    }
    return u;
  }
};
