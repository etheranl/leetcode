// @desc see:https://leetcode.com/problems/median-of-a-binary-search-tree-level/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn level_median(root: Option<Rc<RefCell<TreeNode>>>, level: i32) -> i32 {
        fn dfs(node: Option<&Rc<RefCell<TreeNode>>>, depth: i32, level: i32, nums: &mut Vec<i32>) {
            let Some(rc) = node else { return };
            let n = rc.borrow();
            dfs(n.left.as_ref(), depth + 1, level, nums);
            if depth == level {
                nums.push(n.val);
            }
            dfs(n.right.as_ref(), depth + 1, level, nums);
        }

        let mut nums = Vec::new();
        dfs(root.as_ref(), 0, level, &mut nums);
        if nums.is_empty() {
            -1
        } else {
            nums[nums.len() / 2]
        }
    }
}
