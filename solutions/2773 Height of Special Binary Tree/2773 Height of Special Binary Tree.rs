// @desc see:https://leetcode.com/problems/height-of-special-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn height_of_tree(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Rc<RefCell<TreeNode>>, d: i32, ans: &mut i32) {
            if *ans < d {
                *ans = d;
            }
            let borrowed = node.borrow();
            if let Some(ref left) = borrowed.left {
                let is_leaf_link = left
                    .borrow()
                    .right
                    .as_ref()
                    .is_some_and(|r| Rc::ptr_eq(r, node));
                if !is_leaf_link {
                    dfs(left, d + 1, ans);
                }
            }
            if let Some(ref right) = borrowed.right {
                let is_leaf_link = right
                    .borrow()
                    .left
                    .as_ref()
                    .is_some_and(|l| Rc::ptr_eq(l, node));
                if !is_leaf_link {
                    dfs(right, d + 1, ans);
                }
            }
        }

        let mut ans = 0;
        if let Some(ref r) = root {
            dfs(r, 0, &mut ans);
        }
        ans
    }
}
