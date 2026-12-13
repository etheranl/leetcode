/**
 * @desc see:https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/description/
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
function deleteMiddle(head) {
    const dummy = new ListNode(0, head);
    let [slow, fast] = [
        dummy,
        head
    ];
    while(fast && fast.next){
        slow = slow.next;
        fast = fast.next.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}
