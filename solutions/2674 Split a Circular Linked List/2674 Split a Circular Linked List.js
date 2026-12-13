/**
 * @desc see:https://leetcode.com/problems/split-a-circular-linked-list/description/
 */

function splitCircularLinkedList(list) {
    let a = list;
    let b = list;
    while(b.next !== list && b.next.next !== list){
        a = a.next;
        b = b.next.next;
    }
    if (b.next !== list) {
        b = b.next;
    }
    const list2 = a.next;
    b.next = list2;
    a.next = list;
    return [
        list,
        list2
    ];
}
