/**
 * @desc see:https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
function minEdgeReversals(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [x, y] of edges){
        g[x].push([
            y,
            1
        ]);
        g[y].push([
            x,
            -1
        ]);
    }
    const ans = Array(n).fill(0);
    const dfs = (i, fa)=>{
        for (const [j, k] of g[i]){
            if (j !== fa) {
                ans[0] += k < 0 ? 1 : 0;
                dfs(j, i);
            }
        }
    };
    const dfs2 = (i, fa)=>{
        for (const [j, k] of g[i]){
            if (j !== fa) {
                ans[j] = ans[i] + k;
                dfs2(j, i);
            }
        }
    };
    dfs(0, -1);
    dfs2(0, -1);
    return ans;
}
