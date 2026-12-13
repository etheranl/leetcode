// @desc see:https://leetcode.com/problems/remove-nodes-from-linked-list/description/

impl Solution {
    pub fn remove_nodes(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut stack = None::<Box<ListNode>>;
        let mut iter = head;

        while let Some(mut node) = iter {
            iter = node.next.take();

            while let Some(top) = &stack {
                if top.val < node.val {
                    stack = stack.unwrap().next;
                } else {
                    break;
                }
            }

            node.next = stack;
            stack = Some(node);
        }

        let mut result = None;
        let mut iter = stack;

        while let Some(mut node) = iter {
            iter = node.next.take();
            node.next = result;
            result = Some(node);
        }

        result
    }
}
