/**
 * @desc see:https://leetcode.com/problems/island-perimeter/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var islandPerimeter = function (grid) {
  let perimeter = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (!grid[r][c]) continue;
      perimeter += 4;
      if (r > 0 && grid[r - 1][c]) perimeter -= 2;
      if (c > 0 && grid[r][c - 1]) perimeter -= 2;
    }
  }
  return perimeter;
};
