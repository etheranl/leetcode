/**
 * @desc see:https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {number[]} nums
 * @param {ListNode} head
 * @return {ListNode}
 */
function modifiedList(nums, head) {
    const s = new Set(nums);
    const dummy = new ListNode(0, head);
    for(let pre = dummy; pre.next;){
        if (s.has(pre.next.val)) {
            pre.next = pre.next.next;
        } else {
            pre = pre.next;
        }
    }
    return dummy.next;
}
