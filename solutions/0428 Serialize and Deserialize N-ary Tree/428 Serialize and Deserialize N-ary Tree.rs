// @desc see:https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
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

    pub fn serialize(&self, root: Option<Rc<RefCell<Node>>>) -> String {
        let Some(root_rc) = root else {
            return String::new();
        };
        let mut ans = vec![root_rc.borrow().val.to_string()];
        let mut q = VecDeque::new();
        q.push_back(root_rc);
        while let Some(rc) = q.pop_front() {
            let children = rc.borrow().children.clone();
            for child_opt in children {
                if let Some(child) = child_opt {
                    ans.push(child.borrow().val.to_string());
                    q.push_back(child);
                }
            }
            ans.push("#".to_string());
        }
        ans.join(",")
    }

    pub fn deserialize(&self, data: String) -> Option<Rc<RefCell<Node>>> {
        if data.is_empty() {
            return None;
        }
        let vals: Vec<&str> = data.split(',').collect();
        let root_val: i32 = vals[0].parse().unwrap();
        let root = Rc::new(RefCell::new(Node::new(root_val)));
        let mut q = VecDeque::new();
        q.push_back(root.clone());
        let mut i = 1;
        while let Some(node) = q.pop_front() {
            while i < vals.len() && vals[i] != "#" {
                let v: i32 = vals[i].parse().unwrap();
                let child = Rc::new(RefCell::new(Node::new(v)));
                node.borrow_mut().children.push(Some(child.clone()));
                q.push_back(child);
                i += 1;
            }
            i += 1;
        }
        Some(root)
    }
}
