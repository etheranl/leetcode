// @desc see:https://leetcode.com/problems/split-bst/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn split_bst(
        root: Option<Rc<RefCell<TreeNode>>>,
        target: i32,
    ) -> Vec<Option<Rc<RefCell<TreeNode>>>> {
        let Some(node) = root else {
            return vec![None, None];
        };
        let val = node.borrow().val;
        if val <= target {
            let right = node.borrow_mut().right.take();
            let mut ans = Self::split_bst(right, target);
            node.borrow_mut().right = ans[0].take();
            ans[0] = Some(node);
            ans
        } else {
            let left = node.borrow_mut().left.take();
            let mut ans = Self::split_bst(left, target);
            node.borrow_mut().left = ans[1].take();
            ans[1] = Some(node);
            ans
        }
    }
}
