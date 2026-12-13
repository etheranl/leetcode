/**
 * @desc see:https://leetcode.com/problems/find-the-degree-of-each-vertex/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
function findDegrees(matrix) {
    const n = matrix.length;
    const ans = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        for (const x of matrix[i]){
            ans[i] += x;
        }
    }
    return ans;
}
