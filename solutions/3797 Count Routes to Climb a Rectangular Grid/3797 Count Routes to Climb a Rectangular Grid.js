/**
 * @desc see:https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/description/
 */

/**
 * @param {string[]} grid
 * @param {number} d
 * @return {number}
 */
var numberOfRoutes = function(grid, d) {
  const MOD = 1000000007;
  const n = grid.length;
  const m = grid[0].length;
  let dp = new Int32Array(m).fill(1);
  let tmp = new Int32Array(m);

  const update = (src, dist, row, dst) => {
    let curr = 0;
    const initEnd = Math.min(dist, m);
    for (let j = 0; j < initEnd; j++) {
      curr += src[j];
      if (curr >= MOD) curr -= MOD;
    }
    for (let j = 0; j < m; j++) {
      if (j - dist - 1 >= 0) {
        curr -= src[j - dist - 1];
        if (curr < 0) curr += MOD;
      }
      if (j + dist < m) {
        curr += src[j + dist];
        if (curr >= MOD) curr -= MOD;
      }
      dst[j] = row.charCodeAt(j) === 46 ? curr : 0;
    }
  };

  for (let i = n - 1; i >= 0; i--) {
    update(dp, i === n - 1 ? 0 : d - 1, grid[i], tmp);
    update(tmp, d, grid[i], dp);
  }
  let ans = 0;
  for (let j = 0; j < m; j++) {
    ans += dp[j];
    if (ans >= MOD) ans -= MOD;
  }
  return ans;
};
