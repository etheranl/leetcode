// @desc see:https://leetcode.com/problems/find-root-of-n-ary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Solution {
    pub fn find_root(tree: Vec<Option<Rc<RefCell<Node>>>>) -> Option<Rc<RefCell<Node>>> {
        let mut x = 0;
        for node_opt in &tree {
            if let Some(rc) = node_opt {
                let node = rc.borrow();
                x ^= node.val;
                for child_opt in &node.children {
                    if let Some(child) = child_opt {
                        x ^= child.borrow().val;
                    }
                }
            }
        }
        for node_opt in tree {
            if let Some(rc) = node_opt {
                if rc.borrow().val == x {
                    return Some(rc);
                }
            }
        }
        None
    }
}
