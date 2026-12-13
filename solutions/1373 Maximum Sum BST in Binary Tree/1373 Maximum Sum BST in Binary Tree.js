/**
 * @desc see:https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/description/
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
 * @return {number}
 */
function maxSumBST(root) {
    const inf = 1 << 30;
    let ans = 0;
    const dfs = (root)=>{
        if (!root) {
            return [
                true,
                inf,
                -inf,
                0
            ];
        }
        const [lbst, lmi, lmx, ls] = dfs(root.left);
        const [rbst, rmi, rmx, rs] = dfs(root.right);
        if (lbst && rbst && lmx < root.val && root.val < rmi) {
            const s = ls + rs + root.val;
            ans = Math.max(ans, s);
            return [
                true,
                Math.min(lmi, root.val),
                Math.max(rmx, root.val),
                s
            ];
        }
        return [
            false,
            0,
            0,
            0
        ];
    };
    dfs(root);
    return ans;
}
