/**
 * @desc see:https://leetcode.com/problems/sum-of-distances-in-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
function sumOfDistancesInTree(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const ans = new Array(n).fill(0);
    const size = new Array(n).fill(0);
    const dfs1 = (i, fa, d)=>{
        ans[0] += d;
        size[i] = 1;
        for (const j of g[i]){
            if (j !== fa) {
                dfs1(j, i, d + 1);
                size[i] += size[j];
            }
        }
    };
    const dfs2 = (i, fa, t)=>{
        ans[i] = t;
        for (const j of g[i]){
            if (j !== fa) {
                dfs2(j, i, t - size[j] + n - size[j]);
            }
        }
    };
    dfs1(0, -1, 0);
    dfs2(0, -1, ans[0]);
    return ans;
}
