// @desc see:https://leetcode.com/problems/inorder-successor-in-bst/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn inorder_successor(
        root: Option<Rc<RefCell<TreeNode>>>,
        p: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        let p_val = p?.borrow().val;
        let mut ans = None;
        let mut curr = root;
        while let Some(rc) = curr {
            let (val, left, right) = {
                let n = rc.borrow();
                (n.val, n.left.clone(), n.right.clone())
            };
            if val > p_val {
                ans = Some(rc);
                curr = left;
            } else {
                curr = right;
            }
        }
        ans
    }
}
