// @desc see:https://leetcode.com/problems/count-nodes-that-are-great-enough/description/

use std::cell::RefCell;
use std::collections::BinaryHeap;
use std::rc::Rc;

impl Solution {
    pub fn count_great_enough_nodes(root: Option<Rc<RefCell<TreeNode>>>, k: i32) -> i32 {
        fn dfs(
            node: &Option<Rc<RefCell<TreeNode>>>,
            k: usize,
            ans: &mut i32,
        ) -> BinaryHeap<i32> {
            let Some(rc) = node else {
                return BinaryHeap::new();
            };
            let borrowed = rc.borrow();
            let mut l = dfs(&borrowed.left, k, ans);
            let mut r = dfs(&borrowed.right, k, ans);
            if l.len() < r.len() {
                std::mem::swap(&mut l, &mut r);
            }
            for x in r {
                l.push(x);
                if l.len() > k {
                    l.pop();
                }
            }
            if l.len() == k && l.peek().is_some_and(|&top| borrowed.val > top) {
                *ans += 1;
            }
            l.push(borrowed.val);
            if l.len() > k {
                l.pop();
            }
            l
        }

        let mut ans = 0;
        dfs(&root, k as usize, &mut ans);
        ans
    }
}
