// @desc see:https://leetcode.com/problems/clone-binary-tree-with-random-pointer/description/

use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
    pub random: Option<Rc<RefCell<Node>>>,
}

#[derive(Debug, PartialEq, Eq)]
pub struct NodeCopy {
    pub val: i32,
    pub left: Option<Rc<RefCell<NodeCopy>>>,
    pub right: Option<Rc<RefCell<NodeCopy>>>,
    pub random: Option<Rc<RefCell<NodeCopy>>>,
}

impl Solution {
    pub fn copy_random_binary_tree(
        root: Option<Rc<RefCell<Node>>>,
    ) -> Option<Rc<RefCell<NodeCopy>>> {
        fn dfs(
            node: &Option<Rc<RefCell<Node>>>,
            seen: &mut HashMap<*const RefCell<Node>, Rc<RefCell<NodeCopy>>>,
        ) -> Option<Rc<RefCell<NodeCopy>>> {
            let rc = node.as_ref()?;
            let ptr = Rc::as_ptr(rc);
            if let Some(cloned) = seen.get(&ptr) {
                return Some(Rc::clone(cloned));
            }
            let borrowed = rc.borrow();
            let copy = Rc::new(RefCell::new(NodeCopy {
                val: borrowed.val,
                left: None,
                right: None,
                random: None,
            }));
            seen.insert(ptr, Rc::clone(&copy));
            let left = dfs(&borrowed.left, seen);
            let right = dfs(&borrowed.right, seen);
            let random = dfs(&borrowed.random, seen);
            let mut copy_mut = copy.borrow_mut();
            copy_mut.left = left;
            copy_mut.right = right;
            copy_mut.random = random;
            drop(copy_mut);
            Some(copy)
        }

        let mut seen = HashMap::new();
        dfs(&root, &mut seen)
    }
}
