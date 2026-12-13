// @desc see:https://leetcode.com/problems/remove-duplicates-from-an-unsorted-linked-list/description/

use std::collections::HashMap;

impl Solution {
    pub fn delete_duplicates_unsorted(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut cur_ref = head.as_ref();
        while let Some(node) = cur_ref {
            *cnt.entry(node.val).or_insert(0) += 1;
            cur_ref = node.next.as_ref();
        }

        let mut dummy = Box::new(ListNode::new(0));
        let mut tail = &mut dummy;
        let mut cur = head;
        while let Some(mut node) = cur {
            cur = node.next.take();
            if cnt[&node.val] == 1 {
                tail.next = Some(node);
                tail = tail.next.as_mut().unwrap();
            }
        }
        dummy.next
    }
}
