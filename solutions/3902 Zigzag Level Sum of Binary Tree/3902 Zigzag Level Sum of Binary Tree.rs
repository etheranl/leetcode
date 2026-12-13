// @desc see:https://leetcode.com/problems/zigzag-level-sum-of-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn zigzag_level_sum(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i64> {
        let Some(root) = root else {
            return Vec::new();
        };
        let mut ans = Vec::new();
        let mut q = vec![root];
        let mut left = true;

        while !q.is_empty() {
            let mut nq = Vec::new();
            for node_rc in &q {
                let node = node_rc.borrow();
                if let Some(ref l) = node.left {
                    nq.push(Rc::clone(l));
                }
                if let Some(ref r) = node.right {
                    nq.push(Rc::clone(r));
                }
            }

            let m = q.len();
            let mut s = 0_i64;
            for i in 0..m {
                let node_rc = if left { &q[i] } else { &q[m - i - 1] };
                let node = node_rc.borrow();
                let has_child = if left {
                    node.left.is_some()
                } else {
                    node.right.is_some()
                };
                if !has_child {
                    break;
                }
                s += node.val as i64;
            }
            ans.push(s);
            left = !left;
            q = nq;
        }
        ans
    }
}
