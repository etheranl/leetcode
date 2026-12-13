// @desc see:https://leetcode.com/problems/correct-a-binary-tree/description/

use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;

impl Solution {
    pub fn correct_binary_tree(
        root: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        fn dfs(
            node: Option<Rc<RefCell<TreeNode>>>,
            vis: &mut HashSet<usize>,
        ) -> Option<Rc<RefCell<TreeNode>>> {
            let rc = node?;
            let right = rc.borrow().right.clone();
            if let Some(ref r) = right
                && vis.contains(&(Rc::as_ptr(r) as usize))
            {
                return None;
            }
            vis.insert(Rc::as_ptr(&rc) as usize);
            let new_right = dfs(right, vis);
            let left = rc.borrow().left.clone();
            let new_left = dfs(left, vis);
            {
                let mut b = rc.borrow_mut();
                b.right = new_right;
                b.left = new_left;
            }
            Some(rc)
        }

        let mut vis = HashSet::new();
        dfs(root, &mut vis)
    }
}
