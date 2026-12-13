// @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-i/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub next: Option<Rc<RefCell<Node>>>,
    pub prev: Option<Rc<RefCell<Node>>>,
}

impl Solution {
    pub fn to_array(head: Option<Rc<RefCell<Node>>>) -> Vec<i32> {
        let mut ans = Vec::new();
        let mut cur = head;
        while let Some(node) = cur {
            let borrowed = node.borrow();
            ans.push(borrowed.val);
            cur = borrowed.next.clone();
        }
        ans
    }
}
