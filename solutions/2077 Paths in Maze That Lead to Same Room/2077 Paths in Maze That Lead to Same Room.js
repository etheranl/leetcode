/**
 * @desc see:https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/description/
 */

/**
 * @param {number} n
 * @param {number[][]} corridors
 * @return {number}
 */
var numberOfPaths = function(n, corridors) {
  const graph = Array.from({ length: n + 1 }, () => new Set());

  for (const [room1, room2] of corridors) {
    graph[room1].add(room2);
    graph[room2].add(room1);
  }

  let cycles = 0;

  for (let i = 1; i <= n; i++) {
    const neighbors = Array.from(graph[i]);

    for (let j = 0; j < neighbors.length; j++) {
      for (let k = j + 1; k < neighbors.length; k++) {
        const neighbor1 = neighbors[j];
        const neighbor2 = neighbors[k];

        if (neighbor1 > i && neighbor2 > i && graph[neighbor1].has(neighbor2)) {
          cycles++;
        }
      }
    }
  }

  return cycles;
};
