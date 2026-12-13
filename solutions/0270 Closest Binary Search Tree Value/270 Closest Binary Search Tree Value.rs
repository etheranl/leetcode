// @desc see:https://leetcode.com/problems/closest-binary-search-tree-value/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn closest_value(root: Option<Rc<RefCell<TreeNode>>>, target: f64) -> i32 {
        let mut ans = root.as_ref().map_or(0, |r| r.borrow().val);
        let mut diff = f64::MAX;
        let mut curr = root;
        while let Some(rc) = curr {
            let (val, next) = {
                let node = rc.borrow();
                let next = if target < node.val as f64 {
                    node.left.clone()
                } else {
                    node.right.clone()
                };
                (node.val, next)
            };
            let nxt = (val as f64 - target).abs();
            if nxt < diff || (nxt == diff && val < ans) {
                diff = nxt;
                ans = val;
            }
            curr = next;
        }
        ans
    }
}
