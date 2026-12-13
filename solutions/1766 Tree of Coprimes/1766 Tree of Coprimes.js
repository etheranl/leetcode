/**
 * @desc see:https://leetcode.com/problems/tree-of-coprimes/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number[]}
 */
var getCoprimes = function(nums, edges) {
  const n = nums.length;
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const result = Array(n).fill(-1);
  const valueDepth = Array(51).fill().map(() => []);
  const visited = new Set();

  dfs(0, 0, -1);
  return result;

  function dfs(node, depth, parent) {
    const val = nums[node];
    let maxDepth = -1;
    let closestAncestor = -1;

    for (let i = 1; i <= 50; i++) {
      if (gcd(val, i) === 1 && valueDepth[i].length) {
        const [ancestor, d] = valueDepth[i].at(-1);
        if (d > maxDepth) {
          maxDepth = d;
          closestAncestor = ancestor;
        }
      }
    }

    result[node] = closestAncestor;
    valueDepth[val].push([node, depth]);
    visited.add(node);

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        dfs(neighbor, depth + 1, node);
      }
    }

    valueDepth[val].pop();
  }

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }
};
