/**
 * @desc see:https://leetcode.com/problems/swapping-nodes-in-a-linked-list/description/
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
 * @param {number} k
 * @return {ListNode}
 */
function swapNodes(head, k) {
    let [fast, slow] = [
        head,
        head
    ];
    while(--k){
        fast = fast.next;
    }
    const p = fast;
    while(fast.next){
        fast = fast.next;
        slow = slow.next;
    }
    const q = slow;
    [p.val, q.val] = [
        q.val,
        p.val
    ];
    return head;
}
