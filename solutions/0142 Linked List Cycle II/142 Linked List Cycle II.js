/**
 * @desc see:https://leetcode.com/problems/linked-list-cycle-ii/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var detectCycle = function (head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow !== fast) continue;
    let entry = head;
    while (entry !== slow) {
      entry = entry.next;
      slow = slow.next;
    }
    return entry;
  }
  return null;
};
