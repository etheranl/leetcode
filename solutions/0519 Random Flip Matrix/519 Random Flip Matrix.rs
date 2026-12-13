// @desc see:https://leetcode.com/problems/random-flip-matrix/description/

use std::collections::HashMap;

struct Solution {
    rows: i32,
    cols: i32,
    total: i32,
    map: HashMap<i32, i32>,
    seed: u64,
}

impl Solution {
    fn new(m: i32, n: i32) -> Self {
        Self {
            rows: m,
            cols: n,
            total: m * n,
            map: HashMap::new(),
            seed: 0x9e3779b97f4a7c15,
        }
    }

    fn next_u64(&mut self) -> u64 {
        let mut x = self.seed;
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.seed = x;
        x
    }

    fn flip(&mut self) -> Vec<i32> {
        let r = (self.next_u64() % (self.total as u64)) as i32;
        self.total -= 1;
        let idx = *self.map.get(&r).unwrap_or(&r);
        let tail = *self.map.get(&self.total).unwrap_or(&self.total);
        self.map.insert(r, tail);
        vec![idx / self.cols, idx % self.cols]
    }

    fn reset(&mut self) {
        self.total = self.rows * self.cols;
        self.map.clear();
    }
}
