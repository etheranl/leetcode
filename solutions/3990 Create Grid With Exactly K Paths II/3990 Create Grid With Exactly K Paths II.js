/**
 * @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/description/
 */

var createGrid = function(k) {
    const l = 32 - Math.clz32(k);
    const m = 2 * l;
    const n = l + 3;
    const grid = Array.from({ length: m }, () => Array(n).fill('#'));
    for (let i = 0; i < l; i++) {
        const r = 2 * i;
        grid[r][i] = '.';
        grid[r][i + 1] = '.';
        grid[r + 1][i] = '.';
        grid[r + 1][i + 1] = '.';
        if (k & (1 << i)) {
            for (let c = i + 2; c < n; c++) {
                grid[r][c] = '.';
            }
        }
    }
    for (let r = 0; r < m; r++) {
        grid[r][n - 1] = '.';
    }
    return grid.map(row => row.join(''));
};
