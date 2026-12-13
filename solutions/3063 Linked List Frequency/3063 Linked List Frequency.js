/**
 * @desc see:https://leetcode.com/problems/linked-list-frequency/description/
 */

function frequenciesOfElements(head) {
    const cnt = new Map();
    for(; head; head = head.next){
        cnt.set(head.val, (cnt.get(head.val) || 0) + 1);
    }
    const dummy = new ListNode();
    for (const val of cnt.values()){
        dummy.next = new ListNode(val, dummy.next);
    }
    return dummy.next;
}
