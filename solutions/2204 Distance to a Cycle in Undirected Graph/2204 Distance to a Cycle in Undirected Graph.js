/**
 * @desc see:https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/description/
 */

function distanceToCycle(n, edges) {
    const g = new Array(n).fill(0).map(()=>new Set());
    for (const [a, b] of edges){
        g[a].add(b);
        g[b].add(a);
    }
    const q = [];
    for(let i = 0; i < n; ++i){
        if (g[i].size === 1) {
            q.push(i);
        }
    }
    const f = Array(n).fill(0);
    const seq = [];
    while(q.length){
        const i = q.pop();
        seq.push(i);
        for (const j of g[i]){
            g[j].delete(i);
            f[i] = j;
            if (g[j].size === 1) {
                q.push(j);
            }
        }
        g[i].clear();
    }
    const ans = Array(n).fill(0);
    while(seq.length){
        const i = seq.pop();
        ans[i] = ans[f[i]] + 1;
    }
    return ans;
}
