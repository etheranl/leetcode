// @desc see:https://leetcode.com/problems/print-immutable-linked-list-in-reverse/description/

pub struct ImmutableListNode;
impl ImmutableListNode {
    pub fn print_value(&self) {}
    pub fn get_next(&self) -> Option<ImmutableListNode> {
        None
    }
}

impl Solution {
    pub fn print_linked_list_in_reverse(head: Option<ImmutableListNode>) {
        if let Some(node) = head {
            Self::print_linked_list_in_reverse(node.get_next());
            node.print_value();
        }
    }
}
