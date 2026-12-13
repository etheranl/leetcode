// @desc see:https://leetcode.com/problems/two-sum-bsts/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn two_sum_bsts(
        root1: Option<Rc<RefCell<TreeNode>>>,
        root2: Option<Rc<RefCell<TreeNode>>>,
        target: i32,
    ) -> bool {
        fn inorder(node: &Option<Rc<RefCell<TreeNode>>>, out: &mut Vec<i32>) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            inorder(&n.left, out);
            out.push(n.val);
            inorder(&n.right, out);
        }

        let mut v1 = Vec::new();
        let mut v2 = Vec::new();
        inorder(&root1, &mut v1);
        inorder(&root2, &mut v2);

        let mut i = 0usize;
        let mut j = v2.len() as isize - 1;
        while i < v1.len() && j >= 0 {
            let sum = v1[i] + v2[j as usize];
            if sum == target {
                return true;
            }
            if sum < target {
                i += 1;
            } else {
                j -= 1;
            }
        }
        false
    }
}
