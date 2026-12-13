// @desc see:https://leetcode.com/problems/inorder-successor-in-bst-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
    pub parent: Option<Rc<RefCell<Node>>>,
}

impl Node {
    #[inline]
    pub fn new(val: i32) -> Self {
        Self {
            val,
            left: None,
            right: None,
            parent: None,
        }
    }
}

impl Solution {
    pub fn inorder_successor(
        node: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        let mut cur = node?;
        let right = cur.borrow().right.clone();
        if let Some(mut r) = right {
            loop {
                let left = r.borrow().left.clone();
                match left {
                    Some(l) => r = l,
                    None => return Some(r),
                }
            }
        }
        loop {
            let parent = cur.borrow().parent.clone()?;
            let is_right = parent
                .borrow()
                .right
                .as_ref()
                .is_some_and(|r| Rc::ptr_eq(r, &cur));
            if !is_right {
                return Some(parent);
            }
            cur = parent;
        }
    }
}
