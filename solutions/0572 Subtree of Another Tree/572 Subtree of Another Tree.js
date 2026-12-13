/**
 * @desc see:https://leetcode.com/problems/subtree-of-another-tree/description/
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
 * @param {TreeNode} subRoot
 * @return {boolean}
 */
var isSubtree = function (root, subRoot) {
  const same = (a, b) => {
    if (!a || !b) return a === b;
    return a.val === b.val && same(a.left, b.left) && same(a.right, b.right);
  };
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    if (!node) continue;
    if (same(node, subRoot)) return true;
    stack.push(node.left, node.right);
  }
  return false;
};
