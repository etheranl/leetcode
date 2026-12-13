// @desc see:https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn helper(node: &mut Option<Rc<RefCell<TreeNode>>>, limit: i32) -> i32 {
        #[expect(clippy::option_if_let_else, reason = "false positive")]
        if let Some(node_ref) = node.as_deref() {
            let mut node_ref = node_ref.borrow_mut();
            let child_limit = limit - node_ref.val;
            let left_sum = Self::helper(&mut node_ref.left, child_limit);
            let right_sum = Self::helper(&mut node_ref.right, child_limit);
            let mut max_sum = left_sum.max(right_sum);

            if max_sum == i32::MIN {
                max_sum = node_ref.val;
            } else {
                max_sum += node_ref.val;
            }

            drop(node_ref);

            if max_sum != i32::MIN && max_sum < limit {
                *node = None;
            }

            max_sum
        } else {
            i32::MIN
        }
    }

    pub fn sufficient_subset(root: Option<Rc<RefCell<TreeNode>>>, limit: i32) -> Option<Rc<RefCell<TreeNode>>> {
        let mut root = root;

        Self::helper(&mut root, limit);

        root
    }
}
