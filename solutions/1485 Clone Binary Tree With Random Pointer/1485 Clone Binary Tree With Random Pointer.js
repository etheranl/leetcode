/**
 * @desc see:https://leetcode.com/problems/clone-binary-tree-with-random-pointer/description/
 */

function copyRandomBinaryTree(root) {
    const seen = new Map();
    const dfs = (root)=>{
        if (root === null) {
            return null;
        }
        if (seen.has(root)) {
            return seen.get(root);
        }
        const copy = new NodeCopy(root.val);
        seen.set(root, copy);
        copy.left = dfs(root.left);
        copy.right = dfs(root.right);
        copy.random = dfs(root.random);
        return copy;
    };
    return dfs(root);
}
