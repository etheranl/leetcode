/**
 * @desc see:https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/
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
 * @param {number[]} arr
 * @return {boolean}
 */
var isValidSequence = function(root, arr) {
  return dfs(root, 0);

  function dfs(node, index) {
    if (!node || index >= arr.length || node.val !== arr[index]) {
      return false;
    }

    if (index === arr.length - 1) {
      return !node.left && !node.right;
    }

    return dfs(node.left, index + 1) || dfs(node.right, index + 1);
  }
};
