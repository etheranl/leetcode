// @desc see:https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn minimum_level(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut q = VecDeque::new();
        if let Some(r) = root {
            q.push_back(r);
        }
        let mut best_sum = i64::MAX;
        let mut ans = 0;
        let mut level = 1;

        while !q.is_empty() {
            let mut t = 0i64;
            for _ in 0..q.len() {
                let node = q.pop_front().unwrap();
                let borrowed = node.borrow();
                t += borrowed.val as i64;
                if let Some(left) = borrowed.left.clone() {
                    q.push_back(left);
                }
                if let Some(right) = borrowed.right.clone() {
                    q.push_back(right);
                }
            }
            if t < best_sum {
                best_sum = t;
                ans = level;
            }
            level += 1;
        }
        ans
    }
}
