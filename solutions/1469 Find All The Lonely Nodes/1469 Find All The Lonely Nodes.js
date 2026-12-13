/**
 * @desc see:https://leetcode.com/problems/find-all-the-lonely-nodes/description/
 */

function getLonelyNodes(root) {
    const ans = [];
    const dfs = (root)=>{
        if (!root || root.left === root.right) {
            return;
        }
        if (!root.left) {
            ans.push(root.right.val);
        }
        if (!root.right) {
            ans.push(root.left.val);
        }
        dfs(root.left);
        dfs(root.right);
    };
    dfs(root);
    return ans;
}
