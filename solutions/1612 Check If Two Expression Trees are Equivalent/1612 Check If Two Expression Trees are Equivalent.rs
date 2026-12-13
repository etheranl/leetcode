// @desc see:https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: char,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
}

impl Solution {
    pub fn check_equivalence(
        root1: Option<Rc<RefCell<Node>>>,
        root2: Option<Rc<RefCell<Node>>>,
    ) -> bool {
        fn dfs(node: &Option<Rc<RefCell<Node>>>, delta: i32, cnt: &mut [i32; 26]) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            if n.val != '+' {
                cnt[(n.val as u8 - b'a') as usize] += delta;
            }
            dfs(&n.left, delta, cnt);
            dfs(&n.right, delta, cnt);
        }

        let mut cnt = [0i32; 26];
        dfs(&root1, 1, &mut cnt);
        dfs(&root2, -1, &mut cnt);
        cnt.iter().all(|&x| x == 0)
    }
}
