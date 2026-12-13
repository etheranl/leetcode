// @desc see:https://leetcode.com/problems/random-pick-with-blacklist/description/

use std::cell::Cell;
use std::collections::{HashMap, HashSet};

pub struct Solution {
    map: HashMap<i32, i32>,
    k: i32,
    rng: Cell<u64>,
}

impl Solution {
    pub fn new(n: i32, blacklist: Vec<i32>) -> Self {
        let k = n - blacklist.len() as i32;
        let black: HashSet<i32> = blacklist.iter().copied().collect();
        let mut map = HashMap::new();
        let mut i = k;
        for b in blacklist {
            if b < k {
                while black.contains(&i) {
                    i += 1;
                }
                map.insert(b, i);
                i += 1;
            }
        }
        Self {
            map,
            k,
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

    pub fn pick(&self) -> i32 {
        let x = (self.next_rand() % (self.k as u64)) as i32;
        *self.map.get(&x).unwrap_or(&x)
    }
}
