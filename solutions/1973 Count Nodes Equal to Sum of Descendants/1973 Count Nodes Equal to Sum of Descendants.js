/**
 * @desc see:https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/description/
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
var equalToDescendants = function(root) {
  let count = 0;
  dfs(root);
  return count;

  function dfs(node) {
    if (!node) return 0;

    const leftSum = dfs(node.left);
    const rightSum = dfs(node.right);
    const descendantSum = leftSum + rightSum;

    if (node.val === descendantSum) {
      count++;
    }

    return node.val + descendantSum;
  }
};
