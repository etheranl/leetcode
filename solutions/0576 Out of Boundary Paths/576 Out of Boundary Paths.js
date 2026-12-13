/**
 * @desc see:https://leetcode.com/problems/out-of-boundary-paths/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number} maxMove
 * @param {number} startRow
 * @param {number} startColumn
 * @return {number}
 */
var findPaths = function (m, n, maxMove, startRow, startColumn) {
  const MOD = 1000000007;
  let dp = Array.from({ length: m }, () => new Array(n).fill(0)), total = 0;
  dp[startRow][startColumn] = 1;
  for (let move = 0; move < maxMove; move++) {
    const next = Array.from({ length: m }, () => new Array(n).fill(0));
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        const ways = dp[r][c];
        if (!ways) continue;
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = r + dr, nc = c + dc;
          if (nr < 0 || nc < 0 || nr >= m || nc >= n) total = (total + ways) % MOD;
          else next[nr][nc] = (next[nr][nc] + ways) % MOD;
        }
      }
    }
    dp = next;
  }
  return total;
};
