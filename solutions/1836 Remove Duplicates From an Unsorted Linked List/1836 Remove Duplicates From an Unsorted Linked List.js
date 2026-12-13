/**
 * @desc see:https://leetcode.com/problems/remove-duplicates-from-an-unsorted-linked-list/description/
 */

function deleteDuplicatesUnsorted(head) {
    const cnt = new Map();
    for(let cur = head; cur; cur = cur.next){
        const x = cur.val;
        cnt.set(x, (cnt.get(x) ?? 0) + 1);
    }
    const dummy = new ListNode(0, head);
    for(let pre = dummy, cur = head; cur; cur = cur.next){
        if (cnt.get(cur.val) > 1) {
            pre.next = cur.next;
        } else {
            pre = cur;
        }
    }
    return dummy.next;
}
