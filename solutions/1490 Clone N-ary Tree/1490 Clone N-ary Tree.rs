// @desc see:https://leetcode.com/problems/clone-n-ary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Solution {
    pub fn clone_tree(root: Option<Rc<RefCell<Node>>>) -> Option<Rc<RefCell<Node>>> {
        let rc = root?;
        let borrowed = rc.borrow();
        let children = borrowed
            .children
            .iter()
            .map(|c| Self::clone_tree(c.clone()))
            .collect();
        Some(Rc::new(RefCell::new(Node {
            val: borrowed.val,
            children,
        })))
    }
}
