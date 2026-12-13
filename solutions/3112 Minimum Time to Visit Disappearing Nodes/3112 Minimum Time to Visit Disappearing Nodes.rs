// @desc see:https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn minimum_time(n: i32, edges: Vec<Vec<i32>>, disappear: Vec<i32>) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
            g[u].push((v, w));
            g[v].push((u, w));
        }

        let mut dist = vec![i32::MAX; n];
        dist[0] = 0;
        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0, 0usize)));

        while let Some(Reverse((du, u))) = pq.pop() {
            if du > dist[u] {
                continue;
            }
            for &(v, w) in &g[u] {
                let nd = du + w;
                if nd < dist[v] && nd < disappear[v] {
                    dist[v] = nd;
                    pq.push(Reverse((nd, v)));
                }
            }
        }

        (0..n)
            .map(|i| if dist[i] < disappear[i] { dist[i] } else { -1 })
            .collect()
    }
}
