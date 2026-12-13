/**
 * @desc see:https://leetcode.com/problems/sort-linked-list-already-sorted-using-absolute-values/description/
 */

function sortLinkedList(head) {
    let [prev, curr] = [
        head,
        head.next
    ];
    while(curr !== null){
        if (curr.val < 0) {
            const t = curr.next;
            prev.next = t;
            curr.next = head;
            head = curr;
            curr = t;
        } else {
            [prev, curr] = [
                curr,
                curr.next
            ];
        }
    }
    return head;
}
