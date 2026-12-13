// @desc see:https://leetcode.com/problems/equal-tree-partition/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn check_equal_tree(root: Option<Rc<RefCell<TreeNode>>>) -> bool {
        fn sum(node: &Option<Rc<RefCell<TreeNode>>>, seen: &mut Vec<i64>) -> i64 {
            let Some(rc) = node else {
                return 0;
            };
            let n = rc.borrow();
            let s = sum(&n.left, seen) + sum(&n.right, seen) + n.val as i64;
            seen.push(s);
            s
        }

        let mut seen = Vec::new();
        let total = sum(&root, &mut seen);
        if total % 2 != 0 {
            return false;
        }
        seen.pop();
        seen.contains(&(total / 2))
    }
}
