/**
 * @desc see:https://leetcode.com/problems/valid-arrangement-of-pairs/description/
 */

/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
function validArrangement(pairs) {
    const g = new Map();
    const indeg = new Map();
    for (const [u, v] of pairs){
        if (!g.has(u)) {
            g.set(u, []);
        }
        g.get(u).push(v);
        indeg.set(v, (indeg.get(v) || 0) + 1);
    }
    let start = pairs[0][0];
    for (const [u, vs] of g){
        if (vs.length === (indeg.get(u) || 0) + 1) {
            start = u;
            break;
        }
    }
    const ans = [];
    const dfs = (u)=>{
        const vs = g.get(u);
        while(vs && vs.length > 0){
            const v = vs.pop();
            dfs(v);
            ans.push([
                u,
                v
            ]);
        }
    };
    dfs(start);
    ans.reverse();
    return ans;
}
