// @desc see:https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn is_valid_sequence(root: Option<Rc<RefCell<TreeNode>>>, arr: Vec<i32>) -> bool {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, arr: &[i32], u: usize) -> bool {
            let Some(rc) = node else { return false; };
            let n = rc.borrow();
            if u >= arr.len() || n.val != arr[u] {
                return false;
            }
            if u == arr.len() - 1 {
                return n.left.is_none() && n.right.is_none();
            }
            dfs(&n.left, arr, u + 1) || dfs(&n.right, arr, u + 1)
        }

        dfs(&root, &arr, 0)
    }
}
