/**
 * @desc see:https://leetcode.com/problems/remove-nodes-from-linked-list/description/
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
function removeNodes(head) {
    const nums = [];
    for(; head; head = head.next){
        nums.push(head.val);
    }
    const stk = [];
    for (const v of nums){
        while(stk.length && stk.at(-1) < v){
            stk.pop();
        }
        stk.push(v);
    }
    const dummy = new ListNode();
    head = dummy;
    for (const v of stk){
        head.next = new ListNode(v);
        head = head.next;
    }
    return dummy.next;
}
