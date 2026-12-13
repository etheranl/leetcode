/**
 * @desc see:https://leetcode.com/problems/add-two-numbers-ii/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function (l1, l2) {
  const s1 = [], s2 = [];
  for (; l1; l1 = l1.next) s1.push(l1.val);
  for (; l2; l2 = l2.next) s2.push(l2.val);
  let head = null, carry = 0;
  while (s1.length || s2.length || carry) {
    const sum = (s1.pop() || 0) + (s2.pop() || 0) + carry;
    head = new ListNode(sum % 10, head);
    carry = Math.floor(sum / 10);
  }
  return head;
};
