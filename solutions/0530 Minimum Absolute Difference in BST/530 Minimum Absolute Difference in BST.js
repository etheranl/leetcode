/**
 * @desc see:https://leetcode.com/problems/minimum-absolute-difference-in-bst/description/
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
var getMinimumDifference = function (root) {
  const stack = [];
  let cur = root, prev = -Infinity, best = Infinity;
  while (cur || stack.length) {
    while (cur) {
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();
    best = Math.min(best, cur.val - prev);
    prev = cur.val;
    cur = cur.right;
  }
  return best;
};
