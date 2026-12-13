/**
 * @desc see:https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[]}
 */
function findColumnWidth(grid) {
    const n = grid[0].length;
    const ans = new Array(n).fill(0);
    for (const row of grid){
        for(let j = 0; j < n; ++j){
            const w = String(row[j]).length;
            ans[j] = Math.max(ans[j], w);
        }
    }
    return ans;
}
