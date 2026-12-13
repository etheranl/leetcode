/**
 * @desc see:https://leetcode.com/problems/find-largest-value-in-each-tree-row/description/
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
 * @return {number[]}
 */
var largestValues = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    const next = [];
    let max = -Infinity;
    for (const node of level) {
      max = Math.max(max, node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    result.push(max);
    level = next;
  }
  return result;
};
