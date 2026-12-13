// @desc see:https://leetcode.com/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
}

impl Node {
    #[inline]
    pub fn new(val: i32) -> Self {
        Self {
            val,
            left: None,
            right: None,
        }
    }
}

impl Solution {
    pub fn tree_to_doubly_list(
        root: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        fn dfs(
            node: Option<Rc<RefCell<Node>>>,
            prev: &mut Option<Rc<RefCell<Node>>>,
            head: &mut Option<Rc<RefCell<Node>>>,
        ) {
            let Some(rc) = node else {
                return;
            };
            let (left, right) = {
                let n = rc.borrow();
                (n.left.clone(), n.right.clone())
            };
            dfs(left, prev, head);
            if let Some(p) = prev {
                p.borrow_mut().right = Some(rc.clone());
                rc.borrow_mut().left = Some(p.clone());
            } else {
                *head = Some(rc.clone());
            }
            *prev = Some(rc);
            dfs(right, prev, head);
        }

        let mut prev = None;
        let mut head = None;
        dfs(root, &mut prev, &mut head);
        if let (Some(h), Some(p)) = (&head, &prev) {
            p.borrow_mut().right = Some(h.clone());
            h.borrow_mut().left = Some(p.clone());
        }
        head
    }
}
