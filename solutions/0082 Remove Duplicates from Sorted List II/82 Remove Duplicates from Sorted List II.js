/**
 * @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/description/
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
var deleteDuplicates = function (head) {
  const dummy = new ListNode(0, head);
  let prev = dummy;
  while (prev.next) {
    let cur = prev.next;
    if (cur.next && cur.next.val === cur.val) {
      while (cur.next && cur.next.val === cur.val) cur = cur.next;
      prev.next = cur.next;
    } else prev = cur;
  }
  return dummy.next;
};
