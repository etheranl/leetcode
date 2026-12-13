/**
 * @desc see:https://leetcode.com/problems/find-a-good-subset-of-the-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[]}
 */
function goodSubsetofBinaryMatrix(grid) {
    const g = new Map();
    const m = grid.length;
    const n = grid[0].length;
    for(let i = 0; i < m; ++i){
        let mask = 0;
        for(let j = 0; j < n; ++j){
            mask |= grid[i][j] << j;
        }
        if (!mask) {
            return [
                i
            ];
        }
        g.set(mask, i);
    }
    for (const [a, i] of g.entries()){
        for (const [b, j] of g.entries()){
            if ((a & b) === 0) {
                return [
                    Math.min(i, j),
                    Math.max(i, j)
                ];
            }
        }
    }
    return [];
}
