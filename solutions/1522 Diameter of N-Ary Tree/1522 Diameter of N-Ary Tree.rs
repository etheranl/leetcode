// @desc see:https://leetcode.com/problems/diameter-of-n-ary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Solution {
    pub fn diameter(root: Option<Rc<RefCell<Node>>>) -> i32 {
        fn dfs(node: &Option<Rc<RefCell<Node>>>, ans: &mut i32) -> i32 {
            let Some(rc) = node else { return 0; };
            let borrowed = rc.borrow();
            let (mut m1, mut m2) = (0, 0);
            for child in &borrowed.children {
                let d = dfs(child, ans);
                if d > m1 {
                    m2 = m1;
                    m1 = d;
                } else if d > m2 {
                    m2 = d;
                }
            }
            *ans = (*ans).max(m1 + m2);
            1 + m1
        }

        let mut ans = 0;
        dfs(&root, &mut ans);
        ans
    }
}
