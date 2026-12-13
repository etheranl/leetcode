/**
 * @desc see:https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/description/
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
var zigzagLevelOrder = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    const next = [], vals = level.map((node) => node.val);
    result.push(result.length % 2 ? vals.reverse() : vals);
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  return result;
};
