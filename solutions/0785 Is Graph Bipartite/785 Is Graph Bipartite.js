/**
 * @desc see:https://leetcode.com/problems/is-graph-bipartite/description/
 */

/**
 * @param {number[][]} graph
 * @return {boolean}
 */
function isBipartite(graph) {
    const n = graph.length;
    const color = Array(n).fill(0);
    const dfs = (a, c)=>{
        color[a] = c;
        for (const b of graph[a]){
            if (color[b] === c || color[b] === 0 && !dfs(b, -c)) {
                return false;
            }
        }
        return true;
    };
    for(let i = 0; i < n; i++){
        if (color[i] === 0 && !dfs(i, 1)) {
            return false;
        }
    }
    return true;
}
