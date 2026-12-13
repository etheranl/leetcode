/**
 * @desc see:https://leetcode.com/problems/copy-list-with-random-pointer/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val, next, random) {
 *    this.val = val;
 *    this.next = next;
 *    this.random = random;
 * };
 */
/**
 * @param {_Node} head
 * @return {_Node}
 */
var copyRandomList = function (head) {
  const copies = new Map([[null, null]]);
  for (let node = head; node; node = node.next) copies.set(node, new _Node(node.val, null, null));
  for (let node = head; node; node = node.next) {
    const copy = copies.get(node);
    copy.next = copies.get(node.next);
    copy.random = copies.get(node.random);
  }
  return copies.get(head);
};
