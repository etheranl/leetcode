// @desc see:https://leetcode.com/problems/binary-tree-paths/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    fn binary_tree_paths_helper(node: &TreeNode, base: &mut String, result: &mut Vec<String>) {
        use std::fmt::Write;

        let saved_len = base.len();

        base.push_str("->");
        write!(base, "{}", node.val).unwrap();

        match (node.left.as_deref(), node.right.as_deref()) {
            (None, None) => result.push(base.clone()),
            (None, Some(child)) | (Some(child), None) => {
                Self::binary_tree_paths_helper(&child.borrow(), base, result);
            }
            (Some(left), Some(right)) => {
                Self::binary_tree_paths_helper(&left.borrow(), base, result);
                Self::binary_tree_paths_helper(&right.borrow(), base, result);
            }
        }

        base.truncate(saved_len);
    }

    pub fn binary_tree_paths(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<String> {
        let mut result = Vec::new();

        if let Some(node) = root.as_deref() {
            let node = node.borrow();
            let mut base = node.val.to_string();

            match (node.left.as_deref(), node.right.as_deref()) {
                (None, None) => result.push(base),
                (None, Some(child)) | (Some(child), None) => {
                    Self::binary_tree_paths_helper(&child.borrow(), &mut base, &mut result);
                }
                (Some(left), Some(right)) => {
                    Self::binary_tree_paths_helper(&left.borrow(), &mut base, &mut result);
                    Self::binary_tree_paths_helper(&right.borrow(), &mut base, &mut result);
                }
            }
        }

        result
    }
}
