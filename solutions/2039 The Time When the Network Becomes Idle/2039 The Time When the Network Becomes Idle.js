/**
 * @desc see:https://leetcode.com/problems/the-time-when-the-network-becomes-idle/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} patience
 * @return {number}
 */
function networkBecomesIdle(edges, patience) {
    const n = patience.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const vis = Array.from({
        length: n
    }, ()=>false);
    vis[0] = true;
    let q = [
        0
    ];
    let ans = 0;
    for(let d = 1; q.length > 0; ++d){
        const t = d * 2;
        const nq = [];
        for (const u of q){
            for (const v of g[u]){
                if (!vis[v]) {
                    vis[v] = true;
                    nq.push(v);
                    ans = Math.max(ans, ((t - 1) / patience[v] | 0) * patience[v] + t + 1);
                }
            }
        }
        q = nq;
    }
    return ans;
}
