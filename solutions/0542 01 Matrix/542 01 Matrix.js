/**
 * @desc see:https://leetcode.com/problems/01-matrix/description/
 */

/**
 * @param {number[][]} mat
 * @return {number[][]}
 */
var updateMatrix = function (mat) {
  const m = mat.length, n = mat[0].length;
  const dist = Array.from({ length: m }, () => new Array(n).fill(-1)), queue = [];
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c] !== 0) continue;
      dist[r][c] = 0;
      queue.push([r, c]);
    }
  }
  for (let qi = 0; qi < queue.length; qi++) {
    const [r, c] = queue[qi];
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= m || nc >= n || dist[nr][nc] !== -1) continue;
      dist[nr][nc] = dist[r][c] + 1;
      queue.push([nr, nc]);
    }
  }
  return dist;
};
