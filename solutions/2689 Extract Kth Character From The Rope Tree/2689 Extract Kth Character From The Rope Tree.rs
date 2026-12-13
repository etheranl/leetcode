// @desc see:https://leetcode.com/problems/extract-kth-character-from-the-rope-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct RopeTreeNode {
    pub len: i32,
    pub val: String,
    pub left: Option<Rc<RefCell<RopeTreeNode>>>,
    pub right: Option<Rc<RefCell<RopeTreeNode>>>,
}

impl RopeTreeNode {
    #[inline]
    pub fn new(len: i32, val: String) -> Self {
        RopeTreeNode {
            len,
            val,
            left: None,
            right: None,
        }
    }
}

impl Solution {
    pub fn get_kth_character(root: Option<Rc<RefCell<RopeTreeNode>>>, k: i32) -> char {
        fn dfs(node: &Option<Rc<RefCell<RopeTreeNode>>>) -> String {
            let Some(rc) = node else {
                return String::new();
            };
            let n = rc.borrow();
            if n.len == 0 {
                return n.val.clone();
            }
            let mut s = dfs(&n.left);
            s.push_str(&dfs(&n.right));
            s
        }
        let s = dfs(&root);
        s.as_bytes()[(k - 1) as usize] as char
    }
}
