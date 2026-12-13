// @desc see:https://leetcode.com/problems/binary-search-tree-iterator-ii/description/

use std::cell::RefCell;
use std::rc::Rc;

pub struct BSTIterator {
    nums: Vec<i32>,
    idx: isize,
}

impl BSTIterator {
    pub fn new(root: Option<Rc<RefCell<TreeNode>>>) -> Self {
        fn inorder(node: &Option<Rc<RefCell<TreeNode>>>, nums: &mut Vec<i32>) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            inorder(&n.left, nums);
            nums.push(n.val);
            inorder(&n.right, nums);
        }

        let mut nums = Vec::new();
        inorder(&root, &mut nums);
        BSTIterator { nums, idx: -1 }
    }

    pub fn has_next(&self) -> bool {
        self.idx + 1 < self.nums.len() as isize
    }

    pub fn next(&mut self) -> i32 {
        self.idx += 1;
        self.nums[self.idx as usize]
    }

    pub fn has_prev(&self) -> bool {
        self.idx > 0
    }

    pub fn prev(&mut self) -> i32 {
        self.idx -= 1;
        self.nums[self.idx as usize]
    }
}
