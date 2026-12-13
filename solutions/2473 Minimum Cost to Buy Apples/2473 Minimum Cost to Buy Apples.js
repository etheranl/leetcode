/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples/description/
 */

/**
 * @param {number} n
 * @param {number[][]} roads
 * @param {number[]} appleCost
 * @param {number} k
 * @return {number[]}
 */
var minCost = function(n, roads, appleCost, k) {
  const graph = new Array(n).fill().map(() => []);
  for (const [cityA, cityB, cost] of roads) {
    graph[cityA - 1].push([cityB - 1, cost]);
    graph[cityB - 1].push([cityA - 1, cost]);
  }

  const result = new Array(n);
  for (let startCity = 0; startCity < n; startCity++) {
    result[startCity] = appleCost[startCity];
  }

  const heap = [];
  for (let startCity = 0; startCity < n; startCity++) {
    heap.push([appleCost[startCity], startCity]);
  }
  heap.sort((a, b) => a[0] - b[0]);

  while (heap.length > 0) {
    const [totalCost, currCity] = heap.shift();

    if (result[currCity] < totalCost) continue;

    for (const [neighbor, cost] of graph[currCity]) {
      const newCost = result[currCity] + (k + 1) * cost;
      if (result[neighbor] > newCost) {
        result[neighbor] = newCost;

        let insertIndex = 0;
        while (insertIndex < heap.length && heap[insertIndex][0] <= newCost) {
          insertIndex++;
        }
        heap.splice(insertIndex, 0, [newCost, neighbor]);
      }
    }
  }

  return result;
};
