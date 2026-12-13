/**
 * @desc see:https://leetcode.com/problems/design-linked-list/description/
 */

class LinkNode {
    val;
    next;
    constructor(val, next = null){
        this.val = val;
        this.next = next;
    }
}
class MyLinkedList {
    head;
    constructor(){
        this.head = null;
    }
    get(index) {
        if (this.head == null) {
            return -1;
        }
        let cur = this.head;
        let idxCur = 0;
        while(idxCur < index){
            if (cur.next == null) {
                return -1;
            }
            cur = cur.next;
            idxCur++;
        }
        return cur.val;
    }
    addAtHead(val) {
        this.head = new LinkNode(val, this.head);
    }
    addAtTail(val) {
        const newNode = new LinkNode(val);
        if (this.head == null) {
            this.head = newNode;
            return;
        }
        let cur = this.head;
        while(cur.next != null){
            cur = cur.next;
        }
        cur.next = newNode;
    }
    addAtIndex(index, val) {
        if (index <= 0) {
            return this.addAtHead(val);
        }
        const dummy = new LinkNode(0, this.head);
        let cur = dummy;
        let idxCur = 0;
        while(idxCur < index){
            if (cur.next == null) {
                return;
            }
            cur = cur.next;
            idxCur++;
        }
        cur.next = new LinkNode(val, cur.next || null);
    }
    deleteAtIndex(index) {
        if (index == 0) {
            this.head = (this.head || {}).next;
            return;
        }
        const dummy = new LinkNode(0, this.head);
        let cur = dummy;
        let idxCur = 0;
        while(idxCur < index){
            if (cur.next == null) {
                return;
            }
            cur = cur.next;
            idxCur++;
        }
        cur.next = (cur.next || {}).next;
    }
}
