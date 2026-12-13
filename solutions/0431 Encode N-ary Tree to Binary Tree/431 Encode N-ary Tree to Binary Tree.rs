// @desc see:https://leetcode.com/problems/encode-n-ary-tree-to-binary-tree/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: i32,
    pub children: Vec<Option<Rc<RefCell<Node>>>>,
}

impl Node {
    #[inline]
    pub fn new(val: i32) -> Self {
        Self {
            val,
            children: Vec::new(),
        }
    }
}

pub struct Codec {}

impl Codec {
    pub fn new() -> Self {
        Self {}
    }

    pub fn encode(&self, root: Option<Rc<RefCell<Node>>>) -> Option<Rc<RefCell<TreeNode>>> {
        let root_rc = root?;
        let (val, children) = {
            let n = root_rc.borrow();
            (n.val, n.children.clone())
        };
        let t_root = Rc::new(RefCell::new(TreeNode::new(val)));
        let mut prev_right: Option<Rc<RefCell<TreeNode>>> = None;
        for child in children {
            if let Some(ec) = self.encode(child) {
                if let Some(prev) = prev_right {
                    prev.borrow_mut().right = Some(ec.clone());
                } else {
                    t_root.borrow_mut().left = Some(ec.clone());
                }
                prev_right = Some(ec);
            }
        }
        Some(t_root)
    }

    pub fn decode(&self, data: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<Node>>> {
        let data_rc = data?;
        let (val, mut curr) = {
            let t = data_rc.borrow();
            (t.val, t.left.clone())
        };
        let mut children = Vec::new();
        while let Some(c) = curr {
            let next = c.borrow().right.clone();
            children.push(self.decode(Some(c)));
            curr = next;
        }
        Some(Rc::new(RefCell::new(Node { val, children })))
    }
}
