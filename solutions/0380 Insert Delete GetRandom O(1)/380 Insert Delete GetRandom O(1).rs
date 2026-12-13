// @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1/description/

use std::cell::Cell;
use std::collections::HashMap;

pub struct RandomizedSet {
    pos: HashMap<i32, usize>,
    vals: Vec<i32>,
    rng: Cell<u64>,
}

impl RandomizedSet {
    pub fn new() -> Self {
        Self {
            pos: HashMap::new(),
            vals: Vec::new(),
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

    pub fn insert(&mut self, val: i32) -> bool {
        if self.pos.contains_key(&val) {
            return false;
        }
        self.pos.insert(val, self.vals.len());
        self.vals.push(val);
        true
    }

    pub fn remove(&mut self, val: i32) -> bool {
        let Some(idx) = self.pos.remove(&val) else {
            return false;
        };
        let last = self.vals.pop().unwrap();
        if idx < self.vals.len() {
            self.vals[idx] = last;
            self.pos.insert(last, idx);
        }
        true
    }

    pub fn get_random(&self) -> i32 {
        let idx = (self.next_rand() % (self.vals.len() as u64)) as usize;
        self.vals[idx]
    }
}
