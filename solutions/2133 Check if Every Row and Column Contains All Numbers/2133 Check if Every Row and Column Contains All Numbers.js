/**
 * @desc see:https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/description/
 */

/**
 * @param {number[][]} matrix
 * @return {boolean}
 */
function checkValid(matrix) {
    const n = matrix.length;
    const vis = Array(n + 1).fill(false);
    for (const row of matrix){
        vis.fill(false);
        for (const x of row){
            if (vis[x]) {
                return false;
            }
            vis[x] = true;
        }
    }
    for(let j = 0; j < n; ++j){
        vis.fill(false);
        for(let i = 0; i < n; ++i){
            if (vis[matrix[i][j]]) {
                return false;
            }
            vis[matrix[i][j]] = true;
        }
    }
    return true;
}
