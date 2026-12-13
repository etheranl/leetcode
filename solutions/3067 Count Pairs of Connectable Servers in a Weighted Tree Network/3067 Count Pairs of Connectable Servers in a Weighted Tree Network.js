/**
 * @desc see:https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/
 */

/**
 * @param {number[][]} edges
 * @param {number} signalSpeed
 * @return {number[]}
 */
function countPairsOfConnectableServers(edges, signalSpeed) {
    const n = edges.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b, w] of edges){
        g[a].push([
            b,
            w
        ]);
        g[b].push([
            a,
            w
        ]);
    }
    const dfs = (a, fa, ws)=>{
        let cnt = ws % signalSpeed === 0 ? 1 : 0;
        for (const [b, w] of g[a]){
            if (b != fa) {
                cnt += dfs(b, a, ws + w);
            }
        }
        return cnt;
    };
    const ans = Array(n).fill(0);
    for(let a = 0; a < n; ++a){
        let s = 0;
        for (const [b, w] of g[a]){
            const t = dfs(b, a, w);
            ans[a] += s * t;
            s += t;
        }
    }
    return ans;
}
