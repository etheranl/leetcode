// @desc see:https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn equal_to_descendants(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut i32) -> i64 {
            let Some(rc) = node else {
                return 0;
            };
            let b = rc.borrow();
            let sum = dfs(&b.left, ans) + dfs(&b.right, ans);
            if sum == b.val as i64 {
                *ans += 1;
            }
            b.val as i64 + sum
        }

        let mut ans = 0;
        dfs(&root, &mut ans);
        ans
    }
}
