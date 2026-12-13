/**
 * @desc see:https://leetcode.com/problems/largest-submatrix-with-rearrangements/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number}
 */
function largestSubmatrix(matrix) {
    const m = matrix.length;
    const n = matrix[0].length;
    for(let i = 1; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (matrix[i][j] !== 0) {
                matrix[i][j] = matrix[i - 1][j] + 1;
            }
        }
    }
    let ans = 0;
    for (const row of matrix){
        row.sort((a, b)=>b - a);
        for(let j = 0; j < n; ++j){
            ans = Math.max(ans, (j + 1) * row[j]);
        }
    }
    return ans;
}
