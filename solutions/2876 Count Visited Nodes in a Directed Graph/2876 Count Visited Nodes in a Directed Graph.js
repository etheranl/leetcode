/**
 * @desc see:https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/description/
 */

/**
 * @param {number[]} edges
 * @return {number[]}
 */
function countVisitedNodes(edges) {
    const n = edges.length;
    const ans = Array(n).fill(0);
    const vis = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        if (ans[i] === 0) {
            let [cnt, j] = [
                0,
                i
            ];
            while(vis[j] === 0){
                vis[j] = ++cnt;
                j = edges[j];
            }
            let [cycle, total] = [
                0,
                cnt + ans[j]
            ];
            if (ans[j] === 0) {
                cycle = cnt - vis[j] + 1;
            }
            j = i;
            while(ans[j] === 0){
                ans[j] = Math.max(total--, cycle);
                j = edges[j];
            }
        }
    }
    return ans;
}
