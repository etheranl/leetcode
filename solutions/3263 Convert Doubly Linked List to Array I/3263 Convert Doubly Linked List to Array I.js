/**
 * @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/description/
 */

function toArray(head) {
    const ans = [];
    for(; head; head = head.next){
        ans.push(head.val);
    }
    return ans;
}
