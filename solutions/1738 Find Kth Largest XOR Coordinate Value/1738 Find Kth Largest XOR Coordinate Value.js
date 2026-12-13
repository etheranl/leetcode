/**
 * @desc see:https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
function kthLargestValue(matrix, k) {
    const m = matrix.length;
    const n = matrix[0].length;
    const s = Array.from({
        length: m + 1
    }, ()=>Array.from({
            length: n + 1
        }, ()=>0));
    const ans = [];
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            s[i + 1][j + 1] = s[i + 1][j] ^ s[i][j + 1] ^ s[i][j] ^ matrix[i][j];
            ans.push(s[i + 1][j + 1]);
        }
    }
    ans.sort((a, b)=>b - a);
    return ans[k - 1];
}
