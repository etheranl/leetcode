/**
 * @desc see:https://leetcode.com/problems/count-fertile-pyramids-in-a-land/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let result = 0;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] === 1) {
        result += countPyramidAt(i, j, false);
        result += countPyramidAt(i, j, true);
      }
    }
  }

  return result;

  function countPyramidAt(row, col, isInverse) {
    let height = 0;
    for (let h = 1; ; h++) {
      const r = isInverse ? row - h : row + h;
      if (r < 0 || r >= rows) break;
      const left = col - h;
      const right = col + h;
      if (left < 0 || right >= cols) break;
      let valid = true;
      for (let j = left; j <= right; j++) {
        if (grid[r][j] === 0) {
          valid = false;
          break;
        }
      }
      if (!valid) break;
      height++;
    }
    return height;
  }
};
