/**
 * @desc see:https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxScore = function(grid) {
  const m = grid.length, n = grid[0].length;
  let result = -Infinity;

  for (let i = 0; i < m; i++) {
    const row = grid[i];
    let curr = row[0] + row[1];
    if (curr > result) result = curr;
    for (let j = 2; j < n; j++) {
      curr = (curr > row[j - 1] ? curr : row[j - 1]) + row[j];
      if (curr > result) result = curr;
    }
  }

  for (let j = 0; j < n; j++) {
    let curr = grid[0][j] + grid[1][j];
    if (curr > result) result = curr;
    for (let i = 2; i < m; i++) {
      const prev = grid[i - 1][j];
      curr = (curr > prev ? curr : prev) + grid[i][j];
      if (curr > result) result = curr;
    }
  }

  for (let i = 1; i + 1 < m; i++) {
    const row = grid[i];
    for (let j = 1; j + 1 < n; j++) {
      if (row[j] > result) result = row[j];
    }
  }

  return result;
};
