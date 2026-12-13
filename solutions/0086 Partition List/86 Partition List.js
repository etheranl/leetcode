/**
 * @desc see:https://leetcode.com/problems/partition-list/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} x
 * @return {ListNode}
 */
var partition = function (head, x) {
  const small = new ListNode(0), large = new ListNode(0);
  let s = small, l = large;
  for (let cur = head; cur; cur = cur.next) {
    if (cur.val < x) {
      s.next = cur;
      s = cur;
    } else {
      l.next = cur;
      l = cur;
    }
  }
  l.next = null;
  s.next = large.next;
  return small.next;
};
