/**
 * @desc see:https://leetcode.com/problems/zigzag-grid-traversal-with-skip/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[]}
 */
function zigzagTraversal(grid) {
    const ans = [];
    let ok = true;
    for(let i = 0; i < grid.length; ++i){
        if (i % 2) {
            grid[i].reverse();
        }
        for (const x of grid[i]){
            if (ok) {
                ans.push(x);
            }
            ok = !ok;
        }
    }
    return ans;
}
