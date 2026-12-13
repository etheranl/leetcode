// @desc see:https://leetcode.com/problems/closest-binary-search-tree-value-ii/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn closest_k_values(
        root: Option<Rc<RefCell<TreeNode>>>,
        target: f64,
        k: i32,
    ) -> Vec<i32> {
        fn dfs(
            node: &Option<Rc<RefCell<TreeNode>>>,
            target: f64,
            k: usize,
            ans: &mut VecDeque<i32>,
        ) {
            let Some(rc) = node else {
                return;
            };
            let n = rc.borrow();
            dfs(&n.left, target, k, ans);
            if ans.len() < k {
                ans.push_back(n.val);
            } else {
                if (n.val as f64 - target).abs() >= (ans[0] as f64 - target).abs() {
                    return;
                }
                ans.pop_front();
                ans.push_back(n.val);
            }
            dfs(&n.right, target, k, ans);
        }

        let mut ans = VecDeque::new();
        dfs(&root, target, k.max(0) as usize, &mut ans);
        ans.into()
    }
}
