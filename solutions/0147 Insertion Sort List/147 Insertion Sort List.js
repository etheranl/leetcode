/**
 * @desc see:https://leetcode.com/problems/insertion-sort-list/description/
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
 * @return {ListNode}
 */
var insertionSortList = function (head) {
  const dummy = new ListNode(-Infinity);
  let cur = head;
  while (cur) {
    const next = cur.next;
    let prev = dummy;
    while (prev.next && prev.next.val <= cur.val) prev = prev.next;
    cur.next = prev.next;
    prev.next = cur;
    cur = next;
  }
  return dummy.next;
};
