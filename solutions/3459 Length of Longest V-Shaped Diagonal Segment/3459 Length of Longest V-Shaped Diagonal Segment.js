/**
 * @desc see:https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var lenOfVDiagonal = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const dirs = [1, 1, -1, -1, 1];
    const memo = new Int16Array(m * n * 8).fill(-1);

    const dfs = (i, j, k, cnt) => {
        const key = (((i * n + j) * 4 + k) * 2) + cnt;
        if (memo[key] !== -1) return memo[key];
        const x = i + dirs[k];
        const y = j + dirs[k + 1];
        const target = grid[i][j] === 1 ? 2 : 2 - grid[i][j];
        if (x < 0 || x >= m || y < 0 || y >= n || grid[x][y] !== target) {
            memo[key] = 0;
            return 0;
        }
        let res = dfs(x, y, k, cnt);
        if (cnt > 0) {
            const turned = dfs(x, y, (k + 1) & 3, 0);
            if (turned > res) res = turned;
        }
        memo[key] = 1 + res;
        return 1 + res;
    };

    let ans = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) {
                for (let k = 0; k < 4; k++) {
                    const cand = dfs(i, j, k, 1) + 1;
                    if (cand > ans) ans = cand;
                }
            }
        }
    }
    return ans;
};
