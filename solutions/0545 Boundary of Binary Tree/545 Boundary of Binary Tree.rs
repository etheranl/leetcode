// @desc see:https://leetcode.com/problems/boundary-of-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn boundary_of_binary_tree(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i32> {
        fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, kind: u8, out: &mut Vec<i32>) {
            let Some(rc) = node else {
                return;
            };
            let n = rc.borrow();
            let is_leaf = n.left.is_none() && n.right.is_none();
            match kind {
                0 => {
                    if !is_leaf {
                        out.push(n.val);
                        if n.left.is_some() {
                            dfs(&n.left, 0, out);
                        } else {
                            dfs(&n.right, 0, out);
                        }
                    }
                }
                1 => {
                    if is_leaf {
                        out.push(n.val);
                    } else {
                        dfs(&n.left, 1, out);
                        dfs(&n.right, 1, out);
                    }
                }
                _ => {
                    if !is_leaf {
                        out.push(n.val);
                        if n.right.is_some() {
                            dfs(&n.right, 2, out);
                        } else {
                            dfs(&n.left, 2, out);
                        }
                    }
                }
            }
        }

        let Some(root_rc) = root else {
            return Vec::new();
        };
        let r = root_rc.borrow();
        let mut ans = vec![r.val];
        if r.left.is_none() && r.right.is_none() {
            return ans;
        }
        let mut left = Vec::new();
        let mut leaves = Vec::new();
        let mut right = Vec::new();
        dfs(&r.left, 0, &mut left);
        dfs(&Some(root_rc.clone()), 1, &mut leaves);
        dfs(&r.right, 2, &mut right);
        ans.extend(left);
        ans.extend(leaves);
        ans.extend(right.into_iter().rev());
        ans
    }
}
