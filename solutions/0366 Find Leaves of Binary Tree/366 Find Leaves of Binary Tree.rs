// @desc see:https://leetcode.com/problems/find-leaves-of-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn find_leaves(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, ans: &mut Vec<Vec<i32>>) -> usize {
            let Some(rc) = node else {
                return 0;
            };
            let n = rc.borrow();
            let l = dfs(&n.left, ans);
            let r = dfs(&n.right, ans);
            let h = l.max(r);
            if ans.len() == h {
                ans.push(Vec::new());
            }
            ans[h].push(n.val);
            h + 1
        }

        let mut ans = Vec::new();
        dfs(&root, &mut ans);
        ans
    }
}
