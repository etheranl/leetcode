/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minimumOperations(grid) {
    const [m, n] = [
        grid.length,
        grid[0].length
    ];
    let ans = 0;
    for(let j = 0; j < n; ++j){
        let pre = -1;
        for(let i = 0; i < m; ++i){
            const cur = grid[i][j];
            if (pre < cur) {
                pre = cur;
            } else {
                ++pre;
                ans += pre - cur;
            }
        }
    }
    return ans;
}
