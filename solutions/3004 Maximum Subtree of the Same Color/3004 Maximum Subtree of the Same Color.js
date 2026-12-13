/**
 * @desc see:https://leetcode.com/problems/maximum-subtree-of-the-same-color/description/
 */

function maximumSubtreeSize(edges, colors) {
    const n = edges.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const size = Array(n).fill(1);
    let ans = 0;
    const dfs = (a, fa)=>{
        let ok = true;
        for (const b of g[a]){
            if (b !== fa) {
                const t = dfs(b, a);
                ok = ok && t && colors[a] === colors[b];
                size[a] += size[b];
            }
        }
        if (ok) {
            ans = Math.max(ans, size[a]);
        }
        return ok;
    };
    dfs(0, -1);
    return ans;
}
