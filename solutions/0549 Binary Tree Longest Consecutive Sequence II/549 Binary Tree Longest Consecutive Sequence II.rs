// @desc see:https://leetcode.com/problems/binary-tree-longest-consecutive-sequence-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn longest_consecutive(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> (i32, i32) {
            let Some(rc) = node else {
                return (0, 0);
            };
            let n = rc.borrow();
            let left = dfs(&n.left, ans);
            let right = dfs(&n.right, ans);
            let mut incr = 1;
            let mut decr = 1;
            if let Some(l) = &n.left {
                let l_val = l.borrow().val;
                if l_val + 1 == n.val {
                    incr = left.0 + 1;
                }
                if l_val - 1 == n.val {
                    decr = left.1 + 1;
                }
            }
            if let Some(r) = &n.right {
                let r_val = r.borrow().val;
                if r_val + 1 == n.val {
                    incr = incr.max(right.0 + 1);
                }
                if r_val - 1 == n.val {
                    decr = decr.max(right.1 + 1);
                }
            }
            *ans = (*ans).max(incr + decr - 1);
            (incr, decr)
        }

        let mut ans = 0;
        dfs(&root, &mut ans);
        ans
    }
}
