/**
 * @desc see:https://leetcode.com/problems/house-robber-iii/description/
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
var rob = function (root) {
  const visit = (node) => {
    if (!node) return [0, 0];
    const left = visit(node.left), right = visit(node.right);
    return [node.val + left[1] + right[1], Math.max(left[0], left[1]) + Math.max(right[0], right[1])];
  };
  return Math.max(...visit(root));
};
