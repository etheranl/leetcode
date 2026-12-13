/**
 * @desc see:https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/description/
 */

/**
 * @param {number} n
 * @param {number[][]} connections
 * @return {number}
 */
function minReorder(n, connections) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of connections){
        g[a].push([
            b,
            1
        ]);
        g[b].push([
            a,
            0
        ]);
    }
    const dfs = (a, fa)=>{
        let ans = 0;
        for (const [b, c] of g[a]){
            if (b !== fa) {
                ans += c + dfs(b, a);
            }
        }
        return ans;
    };
    return dfs(0, -1);
}
