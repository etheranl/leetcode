// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn lowest_common_ancestor(
        root: Option<Rc<RefCell<TreeNode>>>,
        p: Option<Rc<RefCell<TreeNode>>>,
        q: Option<Rc<RefCell<TreeNode>>>,
    ) -> Option<Rc<RefCell<TreeNode>>> {
        fn dfs(
            node: &Option<Rc<RefCell<TreeNode>>>,
            p_val: i32,
            q_val: i32,
            ans: &mut Option<Rc<RefCell<TreeNode>>>,
        ) -> bool {
            let Some(rc) = node else { return false; };
            let n = rc.borrow();
            let l = dfs(&n.left, p_val, q_val, ans);
            let r = dfs(&n.right, p_val, q_val, ans);
            let is_target = n.val == p_val || n.val == q_val;
            if (l && r) || ((l || r) && is_target) {
                *ans = Some(Rc::clone(rc));
            }
            l || r || is_target
        }

        let (Some(p_rc), Some(q_rc)) = (p, q) else {
            return None;
        };
        let p_val = p_rc.borrow().val;
        let q_val = q_rc.borrow().val;
        let mut ans = None;
        dfs(&root, p_val, q_val, &mut ans);
        ans
    }
}
