// @desc see:https://leetcode.com/problems/maximum-average-subtree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn maximum_average_subtree(root: Option<Rc<RefCell<TreeNode>>>) -> f64 {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut f64) -> (i64, i64) {
            let Some(rc) = node else { return (0, 0); };
            let n = rc.borrow();
            let (ls, ln) = dfs(&n.left, ans);
            let (rs, rn) = dfs(&n.right, ans);
            let sum = n.val as i64 + ls + rs;
            let cnt = 1 + ln + rn;
            *ans = ans.max(sum as f64 / cnt as f64);
            (sum, cnt)
        }

        let mut ans = 0.0f64;
        dfs(&root, &mut ans);
        ans
    }
}
