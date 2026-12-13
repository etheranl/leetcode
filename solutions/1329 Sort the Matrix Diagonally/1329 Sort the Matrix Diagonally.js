/**
 * @desc see:https://leetcode.com/problems/sort-the-matrix-diagonally/description/
 */

/**
 * @param {number[][]} mat
 * @return {number[][]}
 */
function diagonalSort(mat) {
    const [m, n] = [
        mat.length,
        mat[0].length
    ];
    const g = Array.from({
        length: m + n
    }, ()=>[]);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            g[m - i + j].push(mat[i][j]);
        }
    }
    for (const e of g){
        e.sort((a, b)=>b - a);
    }
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            mat[i][j] = g[m - i + j].pop();
        }
    }
    return mat;
}
