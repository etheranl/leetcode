/**
 * @desc see:https://leetcode.com/problems/simulate-bomb-explosions-and-falling-boxes/description/
 */

var finalGrid = function(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const nbrs = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const bombs = [];
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === '*') bombs.push([r, c]);
    }
  }

  while (true) {
    let changed = false;
    const exploded = [];
    for (let i = 0; i < bombs.length; i++) {
      const r = bombs[i][0], c = bombs[i][1];
      for (let d = 0; d < 4; d++) {
        const nr = r + dirs[d][0], nc = c + dirs[d][1];
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === '#') {
          exploded.push(i);
          break;
        }
      }
    }
    for (let i = 0; i < exploded.length; i++) {
      const r = bombs[exploded[i]][0], c = bombs[exploded[i]][1];
      for (let d = 0; d < 8; d++) {
        const nr = r + nbrs[d][0], nc = c + nbrs[d][1];
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === '#') {
          grid[nr][nc] = '-';
          changed = true;
        }
      }
    }
    for (let c = 0; c < n; c++) {
      for (let r = m - 2; r >= 0; r--) {
        if (grid[r][c] === '#' && grid[r + 1][c] === '-') {
          grid[r][c] = '-';
          grid[r + 1][c] = '#';
          changed = true;
        }
      }
    }
    if (!changed) break;
  }
  return grid;
};
