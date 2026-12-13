/**
 * @desc see:https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 */
function getAncestors(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
    }
    const ans = Array.from({
        length: n
    }, ()=>[]);
    const bfs = (s)=>{
        const q = [
            s
        ];
        const vis = Array.from({
            length: n
        }, ()=>false);
        vis[s] = true;
        while(q.length){
            const i = q.pop();
            for (const j of g[i]){
                if (!vis[j]) {
                    vis[j] = true;
                    ans[j].push(s);
                    q.push(j);
                }
            }
        }
    };
    for(let i = 0; i < n; ++i){
        bfs(i);
    }
    return ans;
}
