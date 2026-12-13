/**
 * @desc see:https://leetcode.com/problems/matrix-diagonal-sum/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
function diagonalSum(mat) {
    let ans = 0;
    const n = mat.length;
    for(let i = 0; i < n; ++i){
        const j = n - i - 1;
        ans += mat[i][i] + (i === j ? 0 : mat[i][j]);
    }
    return ans;
}
