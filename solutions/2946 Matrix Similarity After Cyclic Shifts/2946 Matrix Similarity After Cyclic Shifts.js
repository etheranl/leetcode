/**
 * @desc see:https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {boolean}
 */
function areSimilar(mat, k) {
    const m = mat.length;
    const n = mat[0].length;
    k %= n;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (i % 2 === 1 && mat[i][j] !== mat[i][(j + k) % n]) {
                return false;
            }
            if (i % 2 === 0 && mat[i][j] !== mat[i][(j - k + n) % n]) {
                return false;
            }
        }
    }
    return true;
}
