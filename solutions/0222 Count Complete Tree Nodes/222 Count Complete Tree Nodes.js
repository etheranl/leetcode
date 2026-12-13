/**
 * @desc see:https://leetcode.com/problems/count-complete-tree-nodes/description/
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
var countNodes = function (root) {
  if (!root) return 0;
  let left = 0, right = 0;
  for (let node = root; node; node = node.left) left++;
  for (let node = root; node; node = node.right) right++;
  if (left === right) return 2 ** left - 1;
  return 1 + countNodes(root.left) + countNodes(root.right);
};
