/**
 * @desc see:https://leetcode.com/problems/path-sum-ii/description/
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
 * @param {number} targetSum
 * @return {number[][]}
 */
var pathSum = function (root, targetSum) {
  const result = [], path = [];
  const dfs = (node, remain) => {
    if (!node) return;
    path.push(node.val);
    if (!node.left && !node.right && remain === node.val) result.push(path.slice());
    dfs(node.left, remain - node.val);
    dfs(node.right, remain - node.val);
    path.pop();
  };
  dfs(root, targetSum);
  return result;
};
