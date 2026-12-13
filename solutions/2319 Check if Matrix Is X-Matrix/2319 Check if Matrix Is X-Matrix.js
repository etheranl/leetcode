/**
 * @desc see:https://leetcode.com/problems/check-if-matrix-is-x-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
function checkXMatrix(grid) {
    const n = grid.length;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (i == j || i + j == n - 1) {
                if (!grid[i][j]) {
                    return false;
                }
            } else if (grid[i][j]) {
                return false;
            }
        }
    }
    return true;
}
