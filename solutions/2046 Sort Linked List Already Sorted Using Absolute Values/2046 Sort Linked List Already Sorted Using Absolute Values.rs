// @desc see:https://leetcode.com/problems/sort-linked-list-already-sorted-using-absolute-values/description/

impl Solution {
    pub fn sort_linked_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut neg_head: Option<Box<ListNode>> = None;
        let mut pos_dummy = Box::new(ListNode { val: 0, next: None });
        let mut pos_tail = &mut pos_dummy;
        let mut curr = head;
        while let Some(mut node) = curr {
            curr = node.next.take();
            if node.val < 0 {
                node.next = neg_head;
                neg_head = Some(node);
            } else {
                pos_tail.next = Some(node);
                pos_tail = pos_tail.next.as_mut().unwrap();
            }
        }
        if neg_head.is_none() {
            return pos_dummy.next;
        }
        let mut tail = &mut neg_head;
        while let Some(node) = tail {
            if node.next.is_none() {
                node.next = pos_dummy.next;
                break;
            }
            tail = &mut node.next;
        }
        neg_head
    }
}
