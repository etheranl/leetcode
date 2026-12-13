/**
 * @desc see:https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/description/
 */

function isPreorder(nodes) {
    let k = 0;
    const g = new Map();
    for (const [i, p] of nodes){
        if (!g.has(p)) {
            g.set(p, []);
        }
        g.get(p).push(i);
    }
    const dfs = (i)=>{
        if (i !== nodes[k][0]) {
            return false;
        }
        ++k;
        for (const j of g.get(i) ?? []){
            if (!dfs(j)) {
                return false;
            }
        }
        return true;
    };
    return dfs(nodes[0][0]) && k === nodes.length;
}
