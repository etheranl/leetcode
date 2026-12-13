// @desc see:https://leetcode.com/problems/minimum-time-to-transport-all-individuals/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_time(n: i32, k: i32, m: i32, time: Vec<i32>, mul: Vec<f64>) -> f64 {
        #[derive(Copy, Clone, PartialEq)]
        struct State(f64, usize);
        impl Eq for State {}
        impl Ord for State {
            fn cmp(&self, other: &Self) -> Ordering {
                other.0.total_cmp(&self.0).then_with(|| self.1.cmp(&other.1))
            }
        }
        impl PartialOrd for State {
            fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
                Some(self.cmp(other))
            }
        }

        let n = n as usize;
        let k = k as usize;
        let m = m as usize;
        if k == 1 && n > 1 {
            return -1.0;
        }

        let size = 1usize << n;
        let full_mask = size - 1;
        let mut popcount = vec![0usize; size];
        let mut max_time = vec![0i32; size];
        for mask in 1..size {
            let lb = mask & mask.wrapping_neg();
            let prev = mask ^ lb;
            let idx = lb.trailing_zeros() as usize;
            popcount[mask] = popcount[prev] + 1;
            max_time[mask] = max_time[prev].max(time[idx]);
        }

        let mut dist = vec![f64::INFINITY; 2 * m * size];
        dist[full_mask] = 0.0;

        let mut heap = BinaryHeap::new();
        heap.push(State(0.0, full_mask));

        while let Some(State(d, state)) = heap.pop() {
            if d != dist[state] {
                continue;
            }
            let mask = state & full_mask;
            if mask == 0 {
                return d;
            }
            let rem = state >> n;
            let r = if rem >= m { 1 } else { 0 };
            let s = if r == 0 { rem } else { rem - m };

            if r == 0 {
                let mut sub = mask;
                while sub > 0 {
                    if popcount[sub] <= k {
                        let t = max_time[sub] as f64 * mul[s];
                        let ns = (s + (t.floor() as usize)) % m;
                        let nmask = mask ^ sub;
                        let nd = d + t;
                        let nstate = ((m + ns) << n) | nmask;
                        if nd < dist[nstate] {
                            dist[nstate] = nd;
                            heap.push(State(nd, nstate));
                        }
                    }
                    sub = (sub - 1) & mask;
                }
            } else {
                for i in 0..n {
                    if ((mask >> i) & 1) == 0 {
                        let sub = 1usize << i;
                        let t = max_time[sub] as f64 * mul[s];
                        let ns = (s + (t.floor() as usize)) % m;
                        let nmask = mask | sub;
                        let nd = d + t;
                        let nstate = (ns << n) | nmask;
                        if nd < dist[nstate] {
                            dist[nstate] = nd;
                            heap.push(State(nd, nstate));
                        }
                    }
                }
            }
        }

        -1.0
    }
}
