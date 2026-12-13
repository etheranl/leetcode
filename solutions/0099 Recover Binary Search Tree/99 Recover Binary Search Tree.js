/**
 * @desc see:https://leetcode.com/problems/recover-binary-search-tree/description/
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
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function (root) {
  const stack = [];
  let first = null, second = null, prev = null, cur = root;
  while (cur || stack.length) {
    while (cur) {
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();
    if (prev && prev.val > cur.val) {
      if (!first) first = prev;
      second = cur;
    }
    prev = cur;
    cur = cur.right;
  }
  [first.val, second.val] = [second.val, first.val];
};
