// @desc see:https://leetcode.com/problems/binary-tree-upside-down/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn upside_down_binary_tree(
        root: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        let root_rc = root?;
        let left = root_rc.borrow_mut().left.take();
        let Some(left_rc) = left else {
            return Some(root_rc);
        };
        let right = root_rc.borrow_mut().right.take();
        let new_root = Self::upside_down_binary_tree(Some(left_rc.clone()));
        {
            let mut left_mut = left_rc.borrow_mut();
            left_mut.left = right;
            left_mut.right = Some(root_rc);
        }
        new_root
    }
}
