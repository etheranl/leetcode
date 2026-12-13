/**
 * @desc see:https://leetcode.com/problems/height-of-special-binary-tree/description/
 */

function heightOfTree(root) {
    let ans = 0;
    const dfs = (root, d)=>{
        ans = Math.max(ans, d++);
        if (root.left && root.left.right !== root) {
            dfs(root.left, d);
        }
        if (root.right && root.right.left !== root) {
            dfs(root.right, d);
        }
    };
    dfs(root, 0);
    return ans;
}
