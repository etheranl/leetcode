// @desc see:https://leetcode.com/problems/merge-in-between-linked-lists/description/

use std::mem;

impl Solution {
    pub fn merge_in_between(
        list1: Option<Box<ListNode>>,
        a: i32,
        b: i32,
        list2: Option<Box<ListNode>>,
    ) -> Option<Box<ListNode>> {
        let mut list1 = list1;
        let a = a.cast_unsigned();
        let b = b.cast_unsigned();

        // Find the node of index `a`.

        let mut cursor = &mut list1;

        for _ in 0..a {
            cursor = &mut cursor.as_deref_mut().unwrap().next;
        }

        // Append `list2` at index `a`.

        let mut list_1_rest = mem::replace(cursor, list2);

        // Remove unused nodes.

        for _ in a..=b {
            list_1_rest = list_1_rest.unwrap().next;
        }

        // Find the tail of the new list.

        while let Some(node) = cursor {
            cursor = &mut node.next;
        }

        // Append remaining nodes to the new list.

        *cursor = list_1_rest;

        list1
    }
}
