/**
 * @desc see:https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/description/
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
  let level = root;
  while (level) {
    const dummy = { next: null };
    let tail = dummy;
    for (let node = level; node; node = node.next) {
      if (node.left) {
        tail.next = node.left;
        tail = tail.next;
      }
      if (node.right) {
        tail.next = node.right;
        tail = tail.next;
      }
    }
    level = dummy.next;
  }
  return root;
};
