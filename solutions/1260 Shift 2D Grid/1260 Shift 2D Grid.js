/**
 * @desc see:https://leetcode.com/problems/shift-2d-grid/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
function shiftGrid(grid, k) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    const ans = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            const idx = (i * n + j + k) % (m * n);
            const [x, y] = [
                Math.floor(idx / n),
                idx % n
            ];
            ans[x][y] = grid[i][j];
        }
    }
    return ans;
}
