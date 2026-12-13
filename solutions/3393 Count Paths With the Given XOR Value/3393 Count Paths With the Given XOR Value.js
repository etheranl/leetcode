/**
 * @desc see:https://leetcode.com/problems/count-paths-with-the-given-xor-value/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countPathsWithXorValue = function(grid, k) {
  const MOD = 1000000007;
  const m = grid.length;
  const n = grid[0].length;
  let dp = new Int32Array(n << 4);
  let ndp = new Int32Array(n << 4);
  dp[0] = 1;

  for (let i = 0; i < m; i++) {
    const row = grid[i];
    for (let j = 0; j < n; j++) {
      const g = row[j];
      const base = j << 4;
      if (j === 0) {
        for (let v = 0; v < 16; v++) {
          ndp[base | (v ^ g)] = dp[base | v];
        }
      } else {
        const prevBase = (j - 1) << 4;
        for (let v = 0; v < 16; v++) {
          let sum = dp[base | v] + ndp[prevBase | v];
          if (sum >= MOD) sum -= MOD;
          ndp[base | (v ^ g)] = sum;
        }
      }
    }
    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }

  return dp[((n - 1) << 4) | k];
};
