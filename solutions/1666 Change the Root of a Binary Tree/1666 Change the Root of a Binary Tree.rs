// @desc see:https://leetcode.com/problems/change-the-root-of-a-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
    pub parent: Option<Rc<RefCell<Node>>>,
}

impl Node {
    #[inline]
    pub fn new(val: i32) -> Self {
        Node {
            val,
            left: None,
            right: None,
            parent: None,
        }
    }
}

impl Solution {
    pub fn flip_binary_tree(
        root: Option<Rc<RefCell<Node>>>,
        leaf: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<Node>>> {
        let (Some(root_rc), Some(leaf_rc)) = (root, leaf) else {
            return None;
        };
        let mut cur = Rc::clone(&leaf_rc);
        let mut p_opt = cur.borrow().parent.clone();
        while !Rc::ptr_eq(&cur, &root_rc) {
            let p = p_opt.expect("parent must exist before reaching root");
            let gp = p.borrow().parent.clone();
            {
                let mut cur_b = cur.borrow_mut();
                if cur_b.left.is_some() {
                    cur_b.right = cur_b.left.take();
                }
                cur_b.left = Some(Rc::clone(&p));
            }
            {
                let mut p_b = p.borrow_mut();
                p_b.parent = Some(Rc::clone(&cur));
                if p_b.left.as_ref().is_some_and(|l| Rc::ptr_eq(l, &cur)) {
                    p_b.left = None;
                } else if p_b.right.as_ref().is_some_and(|r| Rc::ptr_eq(r, &cur)) {
                    p_b.right = None;
                }
            }
            cur = p;
            p_opt = gp;
        }
        leaf_rc.borrow_mut().parent = None;
        Some(leaf_rc)
    }
}
