// @desc see:https://leetcode.com/problems/insertion-sort-list/description/

use std::mem;

impl Solution {
    pub fn insertion_sort_list(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut result: Option<Box<ListNode>> = None;
        let mut head = head;

        while let Some(mut node) = head {
            let mut target = &mut result;

            head = node.next.take();

            loop {
                if let Some(target_node) = target {
                    if target_node.val < node.val {
                        target = &mut target_node.next;
                    } else {
                        target_node.next = Some(mem::replace(target_node, node));

                        break;
                    }
                } else {
                    *target = Some(node);

                    break;
                }
            }
        }

        result
    }
}
