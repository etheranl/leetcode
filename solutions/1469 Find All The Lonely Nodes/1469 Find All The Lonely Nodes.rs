// @desc see:https://leetcode.com/problems/find-all-the-lonely-nodes/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn get_lonely_nodes(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i32> {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut Vec<i32>) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            match (&n.left, &n.right) {
                (None, None) => return,
                (None, Some(r)) => ans.push(r.borrow().val),
                (Some(l), None) => ans.push(l.borrow().val),
                (Some(_), Some(_)) => {}
            }
            dfs(&n.left, ans);
            dfs(&n.right, ans);
        }

        let mut ans = Vec::new();
        dfs(&root, &mut ans);
        ans
    }
}
