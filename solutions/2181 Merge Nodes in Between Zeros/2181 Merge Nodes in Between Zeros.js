/**
 * @desc see:https://leetcode.com/problems/merge-nodes-in-between-zeros/description/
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
function mergeNodes(head) {
    const dummy = new ListNode();
    let tail = dummy;
    let s = 0;
    for(let cur = head.next; cur; cur = cur.next){
        if (cur.val) {
            s += cur.val;
        } else {
            tail.next = new ListNode(s);
            tail = tail.next;
            s = 0;
        }
    }
    return dummy.next;
}
