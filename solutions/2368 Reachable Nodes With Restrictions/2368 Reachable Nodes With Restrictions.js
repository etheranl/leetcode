/**
 * @desc see:https://leetcode.com/problems/reachable-nodes-with-restrictions/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} restricted
 * @return {number}
 */
function reachableNodes(n, edges, restricted) {
    const vis = Array(n).fill(false);
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    for (const i of restricted){
        vis[i] = true;
    }
    const dfs = (i)=>{
        vis[i] = true;
        let ans = 1;
        for (const j of g[i]){
            if (!vis[j]) {
                ans += dfs(j);
            }
        }
        return ans;
    };
    return dfs(0);
}
