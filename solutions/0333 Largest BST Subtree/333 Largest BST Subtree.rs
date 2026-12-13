// @desc see:https://leetcode.com/problems/largest-bst-subtree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn largest_bst_subtree(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> (i32, i32, i32) {
            let Some(rc) = node else {
                return (i32::MAX, i32::MIN, 0);
            };
            let n = rc.borrow();
            let left = dfs(&n.left, ans);
            let right = dfs(&n.right, ans);
            if left.1 < n.val && n.val < right.0 {
                let sz = left.2 + right.2 + 1;
                *ans = (*ans).max(sz);
                (n.val.min(left.0), n.val.max(right.1), sz)
            } else {
                (i32::MIN, i32::MAX, 0)
            }
        }

        let mut ans = 0;
        dfs(&root, &mut ans);
        ans
    }
}
