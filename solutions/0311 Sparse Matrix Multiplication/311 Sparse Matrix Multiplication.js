/**
 * @desc see:https://leetcode.com/problems/sparse-matrix-multiplication/description/
 */

function multiply(mat1, mat2) {
    const [m, n] = [
        mat1.length,
        mat2[0].length
    ];
    const ans = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            for(let k = 0; k < mat2.length; ++k){
                ans[i][j] += mat1[i][k] * mat2[k][j];
            }
        }
    }
    return ans;
}
