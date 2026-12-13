/**
 * @desc see:https://leetcode.com/problems/find-mode-in-binary-search-tree/description/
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
var findMode = function (root) {
  const stack = [];
  let modes = [], best = 0, count = 0, prev = null, cur = root;
  while (cur || stack.length) {
    while (cur) {
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();
    count = cur.val === prev ? count + 1 : 1;
    prev = cur.val;
    if (count > best) {
      best = count;
      modes = [cur.val];
    } else if (count === best) modes.push(cur.val);
    cur = cur.right;
  }
  return modes;
};
