// @desc see:https://leetcode.com/problems/binary-tree-vertical-order-traversal/description/

use std::cell::RefCell;
use std::collections::{BTreeMap, VecDeque};
use std::rc::Rc;

impl Solution {
    pub fn vertical_order(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
        let Some(root_rc) = root else {
            return Vec::new();
        };
        let mut cols: BTreeMap<i32, Vec<i32>> = BTreeMap::new();
        let mut q = VecDeque::new();
        q.push_back((root_rc, 0));
        while let Some((rc, offset)) = q.pop_front() {
            let n = rc.borrow();
            cols.entry(offset).or_default().push(n.val);
            if let Some(left) = &n.left {
                q.push_back((left.clone(), offset - 1));
            }
            if let Some(right) = &n.right {
                q.push_back((right.clone(), offset + 1));
            }
        }
        cols.into_values().collect()
    }
}
