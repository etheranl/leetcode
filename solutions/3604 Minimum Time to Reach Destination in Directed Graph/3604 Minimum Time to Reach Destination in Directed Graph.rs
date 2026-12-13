// @desc see:https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_time(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut adj = vec![Vec::new(); n];
        for e in &edges {
            adj[e[0] as usize].push((e[1] as usize, e[2], e[3]));
        }

        let mut best = vec![i32::MAX; n];
        best[0] = 0;
        let mut heap = BinaryHeap::new();
        heap.push(Reverse((0i32, 0usize)));

        while let Some(Reverse((curr, u))) = heap.pop() {
            if curr != best[u] {
                continue;
            }
            if u == n - 1 {
                return curr;
            }
            for &(v, s, e) in &adj[u] {
                if curr > e {
                    continue;
                }
                let next = curr.max(s) + 1;
                if next < best[v] {
                    best[v] = next;
                    heap.push(Reverse((next, v)));
                }
            }
        }

        -1
    }
}
