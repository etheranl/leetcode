// @desc see:https://leetcode.com/problems/shuffle-an-array/description/

use std::cell::Cell;

pub struct Solution {
    original: Vec<i32>,
    rng: Cell<u64>,
}

impl Solution {
    pub fn new(nums: Vec<i32>) -> Self {
        Self {
            original: nums,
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

    pub fn reset(&self) -> Vec<i32> {
        self.original.clone()
    }

    pub fn shuffle(&self) -> Vec<i32> {
        let mut arr = self.original.clone();
        let n = arr.len();
        for i in 0..n {
            let j = i + (self.next_rand() % ((n - i) as u64)) as usize;
            arr.swap(i, j);
        }
        arr
    }
}
