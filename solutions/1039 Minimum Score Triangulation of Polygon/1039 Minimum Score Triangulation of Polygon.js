/**
 * @desc see:https://leetcode.com/problems/minimum-score-triangulation-of-polygon/description/
 */

/**
 * @param {number[]} values
 * @return {number}
 */
function minScoreTriangulation(values) {
    const n = values.length;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    const dfs = (i, j)=>{
        if (i + 1 === j) {
            return 0;
        }
        if (f[i][j] > 0) {
            return f[i][j];
        }
        let ans = 1 << 30;
        for(let k = i + 1; k < j; ++k){
            ans = Math.min(ans, dfs(i, k) + dfs(k, j) + values[i] * values[k] * values[j]);
        }
        f[i][j] = ans;
        return ans;
    };
    return dfs(0, n - 1);
}
