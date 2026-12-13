/**
 * @desc see:https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/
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
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var buildTree = function (inorder, postorder) {
  const index = new Map();
  inorder.forEach((val, i) => index.set(val, i));
  let post = postorder.length - 1;
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const node = new TreeNode(postorder[post--]);
    const mid = index.get(node.val);
    node.right = build(mid + 1, hi);
    node.left = build(lo, mid - 1);
    return node;
  };
  return build(0, inorder.length - 1);
};
