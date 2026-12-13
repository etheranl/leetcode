// @desc see:https://leetcode.com/problems/max-stack/description/

use std::i32;

#[derive(Default)]
struct MaxStack {
    vec: Vec<i32>,
}

impl MaxStack {
    fn new() -> Self {
        MaxStack { vec: vec![] }
    }

    fn push(&mut self, x: i32) {
        self.vec.push(x);
    }

    fn pop(&mut self) -> i32 {
        self.vec.pop().unwrap()
    }

    fn top(&self) -> i32 {
        *self.vec.last().unwrap()
    }

    fn peek_max(&self) -> i32 {
        let mut max = self.top();
        for &x in &self.vec {
            max = i32::max(max, x);
        }
        max
    }

    fn pop_max(&mut self) -> i32 {
        let mut index = self.vec.len() - 1;
        let mut max = self.top();
        let n = self.vec.len();
        for i in 0..n {
            let j = n - 1 - i;
            let x = self.vec[j];
            if x > max {
                max = x;
                index = j;
            }
        }
        self.vec.remove(index);
        max
    }
}
