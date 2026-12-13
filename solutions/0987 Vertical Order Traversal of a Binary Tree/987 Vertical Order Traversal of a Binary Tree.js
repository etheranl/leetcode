/**
 * @desc see:https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/description/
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
 * @return {number[][]}
 */
function verticalTraversal(root) {
    const nodes = [];
    const dfs = (root, i, j)=>{
        if (!root) {
            return;
        }
        nodes.push([
            j,
            i,
            root.val
        ]);
        dfs(root.left, i + 1, j - 1);
        dfs(root.right, i + 1, j + 1);
    };
    dfs(root, 0, 0);
    nodes.sort((a, b)=>a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
    const ans = [];
    let prev = -2000;
    for (const [j, _, val] of nodes){
        if (j !== prev) {
            prev = j;
            ans.push([]);
        }
        ans.at(-1).push(val);
    }
    return ans;
}
