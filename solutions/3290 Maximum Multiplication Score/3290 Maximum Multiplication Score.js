/**
 * @desc see:https://leetcode.com/problems/maximum-multiplication-score/description/
 */

/**
 * @param {number[]} a
 * @param {number[]} b
 * @return {number}
 */
function maxScore(a, b) {
    const [m, n] = [
        a.length,
        b.length
    ];
    const f = Array.from({
        length: m
    }, ()=>Array(n).fill(-1));
    const dfs = (i, j)=>{
        if (j >= n) {
            return i >= m ? 0 : -Infinity;
        }
        if (i >= m) {
            return 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        return f[i][j] = Math.max(dfs(i, j + 1), a[i] * b[j] + dfs(i + 1, j + 1));
    };
    return dfs(0, 0);
}
