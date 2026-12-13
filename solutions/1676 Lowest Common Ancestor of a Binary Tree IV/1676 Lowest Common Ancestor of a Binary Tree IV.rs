// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/

use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;

impl Solution {
    pub fn lowest_common_ancestor(
        root: Option<Rc<RefCell<TreeNode>>>,
        nodes: Vec<Option<Rc<RefCell<TreeNode>>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        fn dfs(
            node: Option<Rc<RefCell<TreeNode>>>,
            targets: &HashSet<i32>,
        ) -> Option<Rc<RefCell<TreeNode>>> {
            let rc = node?;
            if targets.contains(&rc.borrow().val) {
                return Some(rc);
            }
            let (left, right) = {
                let b = rc.borrow();
                (b.left.clone(), b.right.clone())
            };
            let l = dfs(left, targets);
            let r = dfs(right, targets);
            match (l, r) {
                (Some(_), Some(_)) => Some(rc),
                (l, r) => l.or(r),
            }
        }

        let targets: HashSet<i32> = nodes
            .into_iter()
            .flatten()
            .map(|n| n.borrow().val)
            .collect();
        dfs(root, &targets)
    }
}
