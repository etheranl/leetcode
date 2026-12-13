// @desc see:https://leetcode.com/problems/construct-binary-tree-from-string/description/

use std::cell::RefCell;
use std::rc::Rc;

impl Solution {
    pub fn str2tree(s: String) -> Option<Rc<RefCell<TreeNode>>> {
        fn parse(bytes: &[u8]) -> Option<Rc<RefCell<TreeNode>>> {
            if bytes.is_empty() {
                return None;
            }
            let Some(p) = bytes.iter().position(|&b| b == b'(') else {
                let val: i32 = std::str::from_utf8(bytes).unwrap().parse().unwrap();
                return Some(Rc::new(RefCell::new(TreeNode::new(val))));
            };
            let val: i32 = std::str::from_utf8(&bytes[..p]).unwrap().parse().unwrap();
            let root = Rc::new(RefCell::new(TreeNode::new(val)));
            let mut start = p;
            let mut cnt = 0i32;
            for i in p..bytes.len() {
                if bytes[i] == b'(' {
                    cnt += 1;
                } else if bytes[i] == b')' {
                    cnt -= 1;
                }
                if cnt == 0 {
                    let child = parse(&bytes[start + 1..i]);
                    if p == start {
                        root.borrow_mut().left = child;
                        start = i + 1;
                    } else {
                        root.borrow_mut().right = child;
                    }
                }
            }
            Some(root)
        }

        parse(s.as_bytes())
    }
}
