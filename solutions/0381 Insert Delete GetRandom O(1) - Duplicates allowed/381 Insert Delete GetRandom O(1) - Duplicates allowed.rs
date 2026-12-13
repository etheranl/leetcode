// @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/description/

use std::collections::{HashMap, HashSet};

struct RandomizedCollection {
    seed: u64,
    numbers: Vec<i32>,
    map: HashMap<i32, HashSet<usize>>,
}

impl RandomizedCollection {
    fn new() -> Self {
        Self {
            seed: 0x9e3779b97f4a7c15,
            numbers: Vec::new(),
            map: HashMap::new(),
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

    fn insert(&mut self, val: i32) -> bool {
        let idx = self.numbers.len();
        self.numbers.push(val);
        let entry = self.map.entry(val).or_default();
        let first = entry.is_empty();
        entry.insert(idx);
        first
    }

    fn remove(&mut self, val: i32) -> bool {
        let Some(indices) = self.map.get_mut(&val) else {
            return false;
        };
        let Some(&idx) = indices.iter().next() else {
            return false;
        };
        indices.remove(&idx);
        let last_idx = self.numbers.len() - 1;
        let last_val = self.numbers[last_idx];
        if idx != last_idx {
            self.numbers[idx] = last_val;
            if let Some(last_set) = self.map.get_mut(&last_val) {
                last_set.remove(&last_idx);
                last_set.insert(idx);
            }
        }
        self.numbers.pop();
        if self.map.get(&val).is_some_and(|s| s.is_empty()) {
            self.map.remove(&val);
        }
        true
    }

    fn get_random(&mut self) -> i32 {
        let idx = (self.next_u64() as usize) % self.numbers.len();
        self.numbers[idx]
    }
}
