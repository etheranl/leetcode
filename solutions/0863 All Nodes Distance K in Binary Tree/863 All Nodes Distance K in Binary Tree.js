/**
 * @desc see:https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * @param {TreeNode} root
 * @param {TreeNode} target
 * @param {number} k
 * @return {number[]}
 */
function distanceK(root, target, k) {
    const g = new Map();
    const ans = [];
    const dfs = (node, fa)=>{
        if (!node) {
            return;
        }
        g.set(node, fa);
        dfs(node.left, node);
        dfs(node.right, node);
    };
    const dfs2 = (node, fa, k)=>{
        if (!node) {
            return;
        }
        if (k === 0) {
            ans.push(node.val);
            return;
        }
        for (const nxt of [
            node.left,
            node.right,
            g.get(node) || null
        ]){
            if (nxt !== fa) {
                dfs2(nxt, node, k - 1);
            }
        }
    };
    dfs(root, null);
    dfs2(target, null, k);
    return ans;
}
