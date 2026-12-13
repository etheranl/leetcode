/**
 * @desc see:https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
function countPairs(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const vis = Array(n).fill(false);
    const dfs = (i)=>{
        if (vis[i]) {
            return 0;
        }
        vis[i] = true;
        let cnt = 1;
        for (const j of g[i]){
            cnt += dfs(j);
        }
        return cnt;
    };
    let [ans, s] = [
        0,
        0
    ];
    for(let i = 0; i < n; ++i){
        const t = dfs(i);
        ans += s * t;
        s += t;
    }
    return ans;
}
