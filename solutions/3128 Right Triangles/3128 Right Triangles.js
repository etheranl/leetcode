/**
 * @desc see:https://leetcode.com/problems/right-triangles/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function numberOfRightTriangles(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const rows = Array(m).fill(0);
    const cols = Array(n).fill(0);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            rows[i] += grid[i][j];
            cols[j] += grid[i][j];
        }
    }
    let ans = 0;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (grid[i][j] === 1) {
                ans += (rows[i] - 1) * (cols[j] - 1);
            }
        }
    }
    return ans;
}
