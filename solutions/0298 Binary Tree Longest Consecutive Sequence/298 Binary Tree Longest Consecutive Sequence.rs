// @desc see:https://leetcode.com/problems/binary-tree-longest-consecutive-sequence/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn longest_consecutive(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> i32 {
            let Some(rc) = node else {
                return 0;
            };
            let n = rc.borrow();
            let mut l = dfs(&n.left, ans) + 1;
            let mut r = dfs(&n.right, ans) + 1;
            if n.left.as_ref().is_some_and(|ch| ch.borrow().val - n.val != 1) {
                l = 1;
            }
            if n.right.as_ref().is_some_and(|ch| ch.borrow().val - n.val != 1) {
                r = 1;
            }
            let best = l.max(r);
            *ans = (*ans).max(best);
            best
        }

        let mut ans = 0;
        dfs(&root, &mut ans);
        ans
    }
}
