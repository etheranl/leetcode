// @desc see:https://leetcode.com/problems/minimum-flips-in-binary-tree-to-get-result/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn minimum_flips(root: Option<Rc<RefCell<TreeNode>>>, result: bool) -> i32 {
        const INF: i32 = 1_000_000_000;

        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>) -> (i32, i32) {
            let Some(rc) = node else {
                return (INF, INF);
            };
            let n = rc.borrow();
            let x = n.val;
            if x < 2 {
                return (x, x ^ 1);
            }
            let (l0, l1) = dfs(&n.left);
            let (r0, r1) = dfs(&n.right);
            match x {
                2 => (l0 + r0, (l0 + r1).min(l1 + r0).min(l1 + r1)),
                3 => ((l0 + r0).min(l0 + r1).min(l1 + r0), l1 + r1),
                4 => ((l0 + r0).min(l1 + r1), (l0 + r1).min(l1 + r0)),
                _ => (l1.min(r1), l0.min(r0)),
            }
        }

        let (a, b) = dfs(&root);
        if result { b } else { a }
    }
}
