/**
 * @desc see:https://leetcode.com/problems/create-components-with-same-value/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
var componentValue = function(nums, edges) {
  const n = nums.length;
  const graph = Array.from({ length: n }, () => []);
  const totalSum = nums.reduce((sum, val) => sum + val, 0);

  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  for (let i = n; i >= 1; i--) {
    if (totalSum % i === 0) {
      const target = totalSum / i;
      const [, components] = countNodes(0, -1, target);
      if (components === i) {
        return i - 1;
      }
    }
  }

  return 0;

  function countNodes(node, parent, target) {
    let sum = nums[node];
    let components = 0;

    for (const neighbor of graph[node]) {
      if (neighbor !== parent) {
        const [childSum, childComponents] = countNodes(neighbor, node, target);
        sum += childSum;
        components += childComponents;
      }
    }

    if (sum === target) {
      return [0, components + 1];
    }

    return [sum, components];
  }
};
