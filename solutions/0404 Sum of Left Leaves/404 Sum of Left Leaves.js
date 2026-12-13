/**
 * @desc see:https://leetcode.com/problems/sum-of-left-leaves/description/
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
var sumOfLeftLeaves = function (root) {
  let sum = 0;
  const stack = [[root, false]];
  while (stack.length) {
    const [node, isLeft] = stack.pop();
    if (!node) continue;
    if (!node.left && !node.right && isLeft) sum += node.val;
    stack.push([node.left, true], [node.right, false]);
  }
  return sum;
};
