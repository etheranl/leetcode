/**
 * @desc see:https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/description/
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
 * @return {number}
 */
function pairSum(head) {
    const arr = [];
    let node = head;
    while(node){
        arr.push(node.val);
        node = node.next;
    }
    const n = arr.length;
    let ans = 0;
    for(let i = 0; i < n >> 1; i++){
        ans = Math.max(ans, arr[i] + arr[n - 1 - i]);
    }
    return ans;
}
