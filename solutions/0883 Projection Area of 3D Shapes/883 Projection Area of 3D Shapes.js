/**
 * @desc see:https://leetcode.com/problems/projection-area-of-3d-shapes/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function projectionArea(grid) {
    const xy = grid.flat().filter((v)=>v > 0).length;
    const yz = grid.reduce((acc, row)=>acc + Math.max(...row), 0);
    const zx = grid[0].map((_, i)=>Math.max(...grid.map((row)=>row[i]))).reduce((acc, val)=>acc + val, 0);
    return xy + yz + zx;
}
