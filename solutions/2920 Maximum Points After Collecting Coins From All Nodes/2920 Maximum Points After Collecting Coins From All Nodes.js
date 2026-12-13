/**
 * @desc see:https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} coins
 * @param {number} k
 * @return {number}
 */
function maximumPoints(edges, coins, k) {
    const n = coins.length;
    const f = Array.from({
        length: n
    }, ()=>Array(15).fill(-1));
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const dfs = (i, fa, j)=>{
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        let a = (coins[i] >> j) - k;
        let b = coins[i] >> j + 1;
        for (const c of g[i]){
            if (c !== fa) {
                a += dfs(c, i, j);
                if (j < 14) {
                    b += dfs(c, i, j + 1);
                }
            }
        }
        return f[i][j] = Math.max(a, b);
    };
    return dfs(0, -1, 0);
}
