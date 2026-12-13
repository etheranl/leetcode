/**
 * @desc see:https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/description/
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
function subtreeWithAllDeepest(root) {
    const dfs = (root)=>{
        if (!root) {
            return [
                null,
                0
            ];
        }
        const [l, ld] = dfs(root.left);
        const [r, rd] = dfs(root.right);
        if (ld > rd) {
            return [
                l,
                ld + 1
            ];
        }
        if (ld < rd) {
            return [
                r,
                rd + 1
            ];
        }
        return [
            root,
            ld + 1
        ];
    };
    return dfs(root)[0];
}
