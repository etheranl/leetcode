/**
 * @desc see:https://leetcode.com/problems/populating-next-right-pointers-in-each-node/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val, left, right, next) {
 *    this.val = val === undefined ? null : val;
 *    this.left = left === undefined ? null : left;
 *    this.right = right === undefined ? null : right;
 *    this.next = next === undefined ? null : next;
 * };
 */
/**
 * @param {_Node} root
 * @return {_Node}
 */
var connect = function (root) {
  for (let leftmost = root; leftmost && leftmost.left; leftmost = leftmost.left) {
    for (let node = leftmost; node; node = node.next) {
      node.left.next = node.right;
      if (node.next) node.right.next = node.next.left;
    }
  }
  return root;
};
