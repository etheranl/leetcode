/**
 * @desc see:https://leetcode.com/problems/merge-in-between-linked-lists/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {number} a
 * @param {number} b
 * @param {ListNode} list2
 * @return {ListNode}
 */
function mergeInBetween(list1, a, b, list2) {
    let p = list1;
    let q = list1;
    while(--a > 0){
        p = p.next;
    }
    while(b-- > 0){
        q = q.next;
    }
    p.next = list2;
    while(p.next){
        p = p.next;
    }
    p.next = q.next;
    q.next = null;
    return list1;
}
