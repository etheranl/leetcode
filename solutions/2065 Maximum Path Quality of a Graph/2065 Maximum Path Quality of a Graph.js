/**
 * @desc see:https://leetcode.com/problems/maximum-path-quality-of-a-graph/description/
 */

/**
 * @param {number[]} values
 * @param {number[][]} edges
 * @param {number} maxTime
 * @return {number}
 */
function maximalPathQuality(values, edges, maxTime) {
    const n = values.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v, t] of edges){
        g[u].push([
            v,
            t
        ]);
        g[v].push([
            u,
            t
        ]);
    }
    const vis = Array(n).fill(false);
    vis[0] = true;
    let ans = 0;
    const dfs = (u, cost, value)=>{
        if (u === 0) {
            ans = Math.max(ans, value);
        }
        for (const [v, t] of g[u]){
            if (cost + t <= maxTime) {
                if (vis[v]) {
                    dfs(v, cost + t, value);
                } else {
                    vis[v] = true;
                    dfs(v, cost + t, value + values[v]);
                    vis[v] = false;
                }
            }
        }
    };
    dfs(0, 0, values[0]);
    return ans;
}
