// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/description/

use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
    pub parent: Option<Rc<RefCell<Node>>>,
}

impl Solution {
    pub fn lowest_common_ancestor(
        p: Option<Rc<RefCell<Node>>>,
        q: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        let mut vis = HashSet::new();
        let mut curr = p;
        while let Some(rc) = curr {
            vis.insert(Rc::as_ptr(&rc));
            curr = rc.borrow().parent.clone();
        }
        let mut curr = q;
        while let Some(rc) = curr {
            if vis.contains(&Rc::as_ptr(&rc)) {
                return Some(rc);
            }
            curr = rc.borrow().parent.clone();
        }
        None
    }
}
