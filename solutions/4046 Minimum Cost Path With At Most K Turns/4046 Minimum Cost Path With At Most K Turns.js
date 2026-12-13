/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var minCost = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const INF = 1e9;
    let dp = new Int32Array(m * n);
    let ndp = new Int32Array(m * n);
    dp.fill(INF);
    dp[0] = grid[0][0];

    for (let t = 0; t <= k; t++) {
        ndp.set(dp);
        for (let i = 0; i < m; i++) {
            const row = grid[i];
            const off = i * n;
            let mn = INF;
            for (let j = 0; j < n; j++) {
                if (mn !== INF) mn += row[j];
                if (dp[off + j] < mn) mn = dp[off + j];
                if (mn < ndp[off + j]) ndp[off + j] = mn;
            }
            mn = INF;
            for (let j = n - 1; j >= 0; j--) {
                if (mn !== INF) mn += row[j];
                if (dp[off + j] < mn) mn = dp[off + j];
                if (mn < ndp[off + j]) ndp[off + j] = mn;
            }
        }
        for (let j = 0; j < n; j++) {
            let mn = INF;
            for (let i = 0; i < m; i++) {
                const idx = i * n + j;
                if (mn !== INF) mn += grid[i][j];
                if (dp[idx] < mn) mn = dp[idx];
                if (mn < ndp[idx]) ndp[idx] = mn;
            }
            mn = INF;
            for (let i = m - 1; i >= 0; i--) {
                const idx = i * n + j;
                if (mn !== INF) mn += grid[i][j];
                if (dp[idx] < mn) mn = dp[idx];
                if (mn < ndp[idx]) ndp[idx] = mn;
            }
        }
        const tmp = dp;
        dp = ndp;
        ndp = tmp;
    }
    const ans = dp[m * n - 1];
    return ans === INF ? -1 : ans;
};
