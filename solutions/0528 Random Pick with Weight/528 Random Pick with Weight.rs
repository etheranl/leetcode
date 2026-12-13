// @desc see:https://leetcode.com/problems/random-pick-with-weight/description/

use std::cell::Cell;

pub struct Solution {
    prefix: Vec<i64>,
    rng: Cell<u64>,
}

impl Solution {
    pub fn new(w: Vec<i32>) -> Self {
        let mut prefix = Vec::with_capacity(w.len() + 1);
        prefix.push(0);
        for x in w {
            let last = *prefix.last().unwrap();
            prefix.push(last + x as i64);
        }
        Self {
            prefix,
            rng: Cell::new(0x9E37_79B9_7F4A_7C15),
        }
    }

    fn next_rand(&self) -> u64 {
        let mut x = self.rng.get();
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.rng.set(x);
        x
    }

    pub fn pick_index(&self) -> i32 {
        let total = *self.prefix.last().unwrap() as u64;
        let x = 1 + (self.next_rand() % total) as i64;
        let idx = self.prefix.partition_point(|&v| v < x);
        (idx - 1) as i32
    }
}
