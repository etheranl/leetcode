// @desc see:https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/description/

pub trait Node {
    fn evaluate(&self) -> i32;
}

struct NumberNode {
    value: i32,
}

impl Node for NumberNode {
    fn evaluate(&self) -> i32 {
        self.value
    }
}

struct OperatorNode {
    op: char,
    left: Box<dyn Node>,
    right: Box<dyn Node>,
}

impl Node for OperatorNode {
    fn evaluate(&self) -> i32 {
        let l = self.left.evaluate();
        let r = self.right.evaluate();
        match self.op {
            '+' => l + r,
            '-' => l - r,
            '*' => l * r,
            '/' => l / r,
            _ => 0,
        }
    }
}

pub struct TreeBuilder;

impl TreeBuilder {
    pub fn new() -> Self {
        TreeBuilder
    }

    pub fn build_tree(&self, postfix: Vec<String>) -> Box<dyn Node> {
        let mut stack: Vec<Box<dyn Node>> = Vec::new();
        for token in postfix {
            match token.as_str() {
                "+" | "-" | "*" | "/" => {
                    let right = stack.pop().unwrap();
                    let left = stack.pop().unwrap();
                    let op = token.chars().next().unwrap();
                    stack.push(Box::new(OperatorNode { op, left, right }));
                }
                _ => {
                    let value = token.parse::<i32>().unwrap();
                    stack.push(Box::new(NumberNode { value }));
                }
            }
        }
        stack.pop().unwrap()
    }
}
