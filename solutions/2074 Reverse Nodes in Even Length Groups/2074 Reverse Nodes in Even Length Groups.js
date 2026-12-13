/**
 * @desc see:https://leetcode.com/problems/reverse-nodes-in-even-length-groups/description/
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
function reverseEvenLengthGroups(head) {
    let nums = [];
    let cur = head;
    while(cur){
        nums.push(cur.val);
        cur = cur.next;
    }
    const n = nums.length;
    for(let i = 0, k = 1; i < n; i += k, k++){
        k = Math.min(n - i, k);
        if (!(k & 1)) {
            let tmp = nums.splice(i, k);
            tmp.reverse();
            nums.splice(i, 0, ...tmp);
        }
    }
    cur = head;
    for (let num of nums){
        cur.val = num;
        cur = cur.next;
    }
    return head;
}
