// @desc see:https://leetcode.com/problems/find-nearest-right-node-in-binary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn find_nearest_right_node(
        root: Option<Rc<RefCell<TreeNode>>>,
        u: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        let (Some(root_rc), Some(u_rc)) = (root, u) else {
            return None;
        };
        let mut q = VecDeque::new();
        q.push_back(root_rc);

        while !q.is_empty() {
            let size = q.len();
            for i in 0..size {
                let node = q.pop_front().unwrap();
                if Rc::ptr_eq(&node, &u_rc) {
                    return if i + 1 < size { q.pop_front() } else { None };
                }
                let borrowed = node.borrow();
                if let Some(left) = &borrowed.left {
                    q.push_back(Rc::clone(left));
                }
                if let Some(right) = &borrowed.right {
                    q.push_back(Rc::clone(right));
                }
            }
        }
        None
    }
}
