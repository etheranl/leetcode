// @desc see:https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub next: Option<Rc<RefCell<Node>>>,
}

impl Node {
    #[inline]
    pub fn new(val: i32) -> Self {
        Self { val, next: None }
    }
}

impl Solution {
    pub fn insert(
        head: Option<Rc<RefCell<Node>>>,
        insert_val: i32,
    ) -> Option<Rc<RefCell<Node>>> {
        let node = Rc::new(RefCell::new(Node::new(insert_val)));
        let Some(head_rc) = head else {
            node.borrow_mut().next = Some(node.clone());
            return Some(node);
        };
        let mut prev = head_rc.clone();
        let mut curr = head_rc.borrow().next.clone().unwrap();
        while !Rc::ptr_eq(&curr, &head_rc) {
            let p_val = prev.borrow().val;
            let c_val = curr.borrow().val;
            if (p_val <= insert_val && insert_val <= c_val)
                || (p_val > c_val && (insert_val >= p_val || insert_val <= c_val))
            {
                break;
            }
            let next = curr.borrow().next.clone().unwrap();
            prev = curr;
            curr = next;
        }
        node.borrow_mut().next = Some(curr);
        prev.borrow_mut().next = Some(node);
        Some(head_rc)
    }
}
