// @desc see:https://leetcode.com/problems/count-univalue-subtrees/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn count_unival_subtrees(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> bool {
            let Some(rc) = node else {
                return true;
            };
            let n = rc.borrow();
            let left_ok = dfs(&n.left, ans);
            let right_ok = dfs(&n.right, ans);
            if !left_ok || !right_ok {
                return false;
            }
            if n.left.as_ref().is_some_and(|l| l.borrow().val != n.val) {
                return false;
            }
            if n.right.as_ref().is_some_and(|r| r.borrow().val != n.val) {
                return false;
            }
            *ans += 1;
            true
        }

        let mut ans = 0;
        dfs(&root, &mut ans);
        ans
    }
}
