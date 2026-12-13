// @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub prev: Option<Rc<RefCell<Node>>>,
    pub next: Option<Rc<RefCell<Node>>>,
}

impl Solution {
    pub fn to_array(mut node: Option<Rc<RefCell<Node>>>) -> Vec<i32> {
        while let Some(curr) = node.clone() {
            let prev = curr.borrow().prev.clone();
            if prev.is_some() {
                node = prev;
            } else {
                break;
            }
        }

        let mut ans = Vec::new();
        while let Some(curr) = node {
            let borrowed = curr.borrow();
            ans.push(borrowed.val);
            node = borrowed.next.clone();
        }
        ans
    }
}
