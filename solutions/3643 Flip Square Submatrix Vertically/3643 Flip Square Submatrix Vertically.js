/**
 * @desc see:https://leetcode.com/problems/flip-square-submatrix-vertically/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} x
 * @param {number} y
 * @param {number} k
 * @return {number[][]}
 */
function reverseSubmatrix(grid, x, y, k) {
    for(let i = x; i < x + Math.floor(k / 2); i++){
        const i2 = x + k - 1 - (i - x);
        for(let j = y; j < y + k; j++){
            [grid[i][j], grid[i2][j]] = [
                grid[i2][j],
                grid[i][j]
            ];
        }
    }
    return grid;
}
