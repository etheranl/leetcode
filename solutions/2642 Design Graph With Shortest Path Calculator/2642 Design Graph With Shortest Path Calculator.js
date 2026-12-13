/**
 * @desc see:https://leetcode.com/problems/design-graph-with-shortest-path-calculator/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 */
class Graph {
    g = [];
    constructor(n, edges){
        this.g = Array.from({
            length: n
        }, ()=>Array(n).fill(Infinity));
        for (const [f, t, c] of edges){
            this.g[f][t] = c;
        }
    }
    addEdge(edge) {
        const [f, t, c] = edge;
        this.g[f][t] = c;
    }
    shortestPath(node1, node2) {
        const n = this.g.length;
        const dist = Array(n).fill(Infinity);
        dist[node1] = 0;
        const vis = Array(n).fill(false);
        for(let i = 0; i < n; ++i){
            let t = -1;
            for(let j = 0; j < n; ++j){
                if (!vis[j] && (t === -1 || dist[j] < dist[t])) {
                    t = j;
                }
            }
            vis[t] = true;
            for(let j = 0; j < n; ++j){
                dist[j] = Math.min(dist[j], dist[t] + this.g[t][j]);
            }
        }
        return dist[node2] >= Infinity ? -1 : dist[node2];
    }
}
