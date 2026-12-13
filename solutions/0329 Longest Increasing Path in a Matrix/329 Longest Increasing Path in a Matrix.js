/**
 * @desc see:https://leetcode.com/problems/longest-increasing-path-in-a-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number}
 */
var longestIncreasingPath = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  const value = (i) => matrix[Math.floor(i / n)][i % n];
  const order = Array.from({ length: m * n }, (_, i) => i).sort((a, b) => value(a) - value(b));
  const dp = new Array(m * n).fill(1);
  let best = 1;
  for (const cell of order) {
    const r = Math.floor(cell / n), c = cell % n;
    best = Math.max(best, dp[cell]);
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= m || nc >= n || matrix[nr][nc] <= matrix[r][c]) continue;
      dp[nr * n + nc] = Math.max(dp[nr * n + nc], dp[cell] + 1);
    }
  }
  return best;
};
