/**
 * @desc see:https://leetcode.com/problems/maximum-distinct-path-sum-in-a-binary-tree/description/
 */

function maxSum(root) {
    const g = new Map();
    function dfs(node, p) {
        if (!node) return;
        if (!g.has(node)) g.set(node, []);
        g.get(node).push(p, node.left, node.right);
        dfs(node.left, node);
        dfs(node.right, node);
    }
    const vis = new Set();
    function dfs2(node) {
        if (!node || vis.has(node.val)) return 0;
        vis.add(node.val);
        let res = node.val;
        let best = 0;
        for (const nxt of g.get(node) || []){
            best = Math.max(best, dfs2(nxt));
        }
        vis.delete(node.val);
        return res + best;
    }
    dfs(root, null);
    let ans = -Infinity;
    for (const node of g.keys()){
        ans = Math.max(ans, dfs2(node));
        vis.clear();
    }
    return ans;
}
