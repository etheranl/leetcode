/**
 * @desc see:https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/description/
 */

/**
 * @param {number} upper
 * @param {number} lower
 * @param {number[]} colsum
 * @return {number[][]}
 */
function reconstructMatrix(upper, lower, colsum) {
    const n = colsum.length;
    const ans = Array(2).fill(0).map(()=>Array(n).fill(0));
    for(let j = 0; j < n; ++j){
        if (colsum[j] === 2) {
            ans[0][j] = ans[1][j] = 1;
            upper--;
            lower--;
        } else if (colsum[j] === 1) {
            if (upper > lower) {
                ans[0][j] = 1;
                upper--;
            } else {
                ans[1][j] = 1;
                lower--;
            }
        }
        if (upper < 0 || lower < 0) {
            break;
        }
    }
    return upper || lower ? [] : ans;
}
