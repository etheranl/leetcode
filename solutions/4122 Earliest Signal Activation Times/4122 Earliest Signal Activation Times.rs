// @desc see:https://leetcode.com/problems/earliest-signal-activation-times/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn earliest_activation_times(
        n: i32,
        edges: Vec<Vec<i32>>,
        mut required_signals: Vec<i32>,
    ) -> Vec<i64> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            g[e[0] as usize].push((e[1] as usize, e[2] as i64));
        }

        let mut ans = vec![-1i64; n];
        let mut heap = BinaryHeap::new();
        heap.push(Reverse((0i64, 0usize)));
        required_signals[0] = 1;

        while let Some(Reverse((t, x))) = heap.pop() {
            required_signals[x] -= 1;
            if required_signals[x] != 0 {
                continue;
            }
            ans[x] = t;
            for &(to, delay) in &g[x] {
                heap.push(Reverse((t + delay, to)));
            }
        }

        ans
    }
}
