/**
 * @desc see:https://leetcode.com/problems/print-immutable-linked-list-in-reverse/description/
 */

function printLinkedListInReverse(head) {
    if (head) {
        printLinkedListInReverse(head.next);
        head.printValue();
    }
}
