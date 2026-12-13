// @desc see:https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: char,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
}

impl Node {
    #[inline]
    pub fn new(val: char) -> Self {
        Node {
            val,
            left: None,
            right: None,
        }
    }
}

impl Solution {
    pub fn exp_tree(s: String) -> Option<Rc<RefCell<Node>>> {
        fn prec(op: char) -> i32 {
            match op {
                '+' | '-' => 1,
                '*' | '/' => 2,
                _ => 0,
            }
        }

        fn process_operator(
            op_stack: &mut Vec<char>,
            node_stack: &mut Vec<Option<Rc<RefCell<Node>>>>,
        ) {
            let op = op_stack.pop().unwrap();
            let right = node_stack.pop().unwrap();
            let left = node_stack.pop().unwrap();
            node_stack.push(Some(Rc::new(RefCell::new(Node { val: op, left, right }))));
        }

        let mut op_stack = Vec::new();
        let mut node_stack = Vec::new();

        for ch in s.chars() {
            match ch {
                '0'..='9' => {
                    node_stack.push(Some(Rc::new(RefCell::new(Node::new(ch)))));
                }
                '(' => op_stack.push(ch),
                ')' => {
                    while op_stack.last().is_some_and(|&c| c != '(') {
                        process_operator(&mut op_stack, &mut node_stack);
                    }
                    op_stack.pop();
                }
                '+' | '-' | '*' | '/' => {
                    while op_stack
                        .last()
                        .is_some_and(|&c| c != '(' && prec(c) >= prec(ch))
                    {
                        process_operator(&mut op_stack, &mut node_stack);
                    }
                    op_stack.push(ch);
                }
                _ => {}
            }
        }

        while !op_stack.is_empty() {
            process_operator(&mut op_stack, &mut node_stack);
        }

        node_stack.pop().flatten()
    }
}
