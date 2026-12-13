/**
 * @desc see:https://leetcode.com/problems/matrix-block-sum/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number[][]}
 */
function matrixBlockSum(mat, k) {
    const m = mat.length;
    const n = mat[0].length;
    const s = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            s[i + 1][j + 1] = s[i][j + 1] + s[i + 1][j] - s[i][j] + mat[i][j];
        }
    }
    const ans = Array.from({
        length: m
    }, ()=>Array(n).fill(0));
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            const x1 = Math.max(i - k, 0);
            const y1 = Math.max(j - k, 0);
            const x2 = Math.min(m - 1, i + k);
            const y2 = Math.min(n - 1, j + k);
            ans[i][j] = s[x2 + 1][y2 + 1] - s[x1][y2 + 1] - s[x2 + 1][y1] + s[x1][y1];
        }
    }
    return ans;
}
