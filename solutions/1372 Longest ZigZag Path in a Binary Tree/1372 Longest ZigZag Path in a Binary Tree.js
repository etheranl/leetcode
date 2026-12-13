/**
 * @desc see:https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/description/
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
var longestZigZag = function(root) {
  let result = 0;

  dfs(root, true, 0);
  dfs(root, false, 0);

  return result;

  function dfs(node, isLeft, total) {
    if (!node) return;
    result = Math.max(result, total);
    dfs(node.left, true, isLeft ? 1 : total + 1);
    dfs(node.right, false, isLeft ? total + 1 : 1);
  }
};
