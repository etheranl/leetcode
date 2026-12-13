// @desc see:https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/description/

use std::cell::Cell;

struct Solution {
    rects: Vec<Vec<i32>>,
    pref: Vec<i64>,
    seed: Cell<u64>,
}

impl Solution {
    fn new(rects: Vec<Vec<i32>>) -> Self {
        let mut total = 0i64;
        let mut pref = Vec::with_capacity(rects.len());
        for rect in &rects {
            total += (rect[2] - rect[0] + 1) as i64 * (rect[3] - rect[1] + 1) as i64;
            pref.push(total);
        }
        Self {
            rects,
            pref,
            seed: Cell::new(0x9e3779b97f4a7c15),
        }
    }

    fn next_u64(&self) -> u64 {
        let mut x = self.seed.get();
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.seed.set(x);
        x
    }

    fn pick(&self) -> Vec<i32> {
        let total = *self.pref.last().unwrap() as u64;
        let target = (self.next_u64() % total) as i64 + 1;
        let idx = self.pref.partition_point(|&p| p < target);
        let prev = if idx == 0 { 0 } else { self.pref[idx - 1] };
        let offset = (target - prev - 1) as i32;
        let rect = &self.rects[idx];
        let width = rect[2] - rect[0] + 1;
        vec![rect[0] + offset % width, rect[1] + offset / width]
    }
}
