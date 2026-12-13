/**
 * @desc see:https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val,prev,next,child) {
 *    this.val = val;
 *    this.prev = prev;
 *    this.next = next;
 *    this.child = child;
 * };
 */
/**
 * @param {_Node} head
 * @return {_Node}
 */
var flatten = function (head) {
  for (let node = head; node; node = node.next) {
    if (!node.child) continue;
    let tail = node.child;
    while (tail.next) tail = tail.next;
    tail.next = node.next;
    if (node.next) node.next.prev = tail;
    node.next = node.child;
    node.child.prev = node;
    node.child = null;
  }
  return head;
};
