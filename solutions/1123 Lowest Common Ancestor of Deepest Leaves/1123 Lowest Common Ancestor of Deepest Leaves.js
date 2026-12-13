/**
 * @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
function lcaDeepestLeaves(root) {
    const dfs = (root)=>{
        if (root === null) {
            return [
                null,
                0
            ];
        }
        const [l, d1] = dfs(root.left);
        const [r, d2] = dfs(root.right);
        if (d1 > d2) {
            return [
                l,
                d1 + 1
            ];
        }
        if (d1 < d2) {
            return [
                r,
                d2 + 1
            ];
        }
        return [
            root,
            d1 + 1
        ];
    };
    return dfs(root)[0];
}
