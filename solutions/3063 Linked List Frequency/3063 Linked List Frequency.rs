// @desc see:https://leetcode.com/problems/linked-list-frequency/description/

use std::collections::HashMap;

impl Solution {
    pub fn frequencies_of_elements(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        while let Some(node) = head {
            *cnt.entry(node.val).or_insert(0) += 1;
            head = node.next;
        }
        let mut res: Option<Box<ListNode>> = None;
        for val in cnt.into_values() {
            res = Some(Box::new(ListNode { val, next: res }));
        }
        res
    }
}
