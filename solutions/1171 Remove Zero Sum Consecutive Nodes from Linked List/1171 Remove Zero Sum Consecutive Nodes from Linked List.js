/**
 * @desc see:https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/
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
function removeZeroSumSublists(head) {
    const dummy = new ListNode(0, head);
    const last = new Map();
    let s = 0;
    for(let cur = dummy; cur; cur = cur.next){
        s += cur.val;
        last.set(s, cur);
    }
    s = 0;
    for(let cur = dummy; cur; cur = cur.next){
        s += cur.val;
        cur.next = last.get(s).next;
    }
    return dummy.next;
}
