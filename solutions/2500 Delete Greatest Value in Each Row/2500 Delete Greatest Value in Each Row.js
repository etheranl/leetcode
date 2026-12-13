/**
 * @desc see:https://leetcode.com/problems/delete-greatest-value-in-each-row/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function deleteGreatestValue(grid) {
    for (const row of grid){
        row.sort((a, b)=>a - b);
    }
    let ans = 0;
    for(let j = 0; j < grid[0].length; ++j){
        let t = 0;
        for(let i = 0; i < grid.length; ++i){
            t = Math.max(t, grid[i][j]);
        }
        ans += t;
    }
    return ans;
}
