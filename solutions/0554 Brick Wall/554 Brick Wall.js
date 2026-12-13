/**
 * @desc see:https://leetcode.com/problems/brick-wall/description/
 */

/**
 * @param {number[][]} wall
 * @return {number}
 */
var leastBricks = function (wall) {
  const edges = new Map();
  let best = 0;
  for (const row of wall) {
    let position = 0;
    for (let i = 0; i < row.length - 1; i++) {
      position += row[i];
      const count = (edges.get(position) || 0) + 1;
      edges.set(position, count);
      best = Math.max(best, count);
    }
  }
  return wall.length - best;
};
