// @desc see:https://leetcode.com/problems/find-distance-in-a-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn find_distance(root: Option<Rc<RefCell<TreeNode>>>, p: i32, q: i32) -> i32 {
        fn lca(
            node: Option<Rc<RefCell<TreeNode>>>,
            p: i32,
            q: i32,
        ) -> Option<Rc<RefCell<TreeNode>>> {
            let rc = node?;
            let val = rc.borrow().val;
            if val == p || val == q {
                return Some(rc);
            }
            let (left, right) = {
                let b = rc.borrow();
                (b.left.clone(), b.right.clone())
            };
            let l = lca(left, p, q);
            let r = lca(right, p, q);
            match (l, r) {
                (None, r) => r,
                (l, None) => l,
                (Some(_), Some(_)) => Some(rc),
            }
        }

        fn dist(node: &Option<Rc<RefCell<TreeNode>>>, target: i32) -> i32 {
            let Some(rc) = node else {
                return -1;
            };
            let b = rc.borrow();
            if b.val == target {
                return 0;
            }
            let l = dist(&b.left, target);
            if l >= 0 {
                return l + 1;
            }
            let r = dist(&b.right, target);
            if r >= 0 {
                return r + 1;
            }
            -1
        }

        let ancestor = lca(root, p, q);
        dist(&ancestor, p) + dist(&ancestor, q)
    }
}
