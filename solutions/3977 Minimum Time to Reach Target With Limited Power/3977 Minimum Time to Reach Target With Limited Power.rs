// @desc see:https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_time_max_power(
        n: i32,
        edges: Vec<Vec<i32>>,
        power: i32,
        cost: Vec<i32>,
        source: i32,
        target: i32,
    ) -> Vec<i64> {
        const INF: i64 = i64::MAX / 4;
        let n_us = n as usize;
        let power_us = power as usize;
        let source = source as usize;
        let target = target as usize;

        let mut g = vec![Vec::new(); n_us];
        for e in edges {
            g[e[0] as usize].push((e[1] as usize, e[2] as i64));
        }

        let mut dist = vec![vec![INF; power_us + 1]; n_us];
        let mut pq = BinaryHeap::new();
        dist[source][power_us] = 0;
        pq.push((Reverse(0i64), power_us, source));

        while let Some((Reverse(d), mut p, u)) = pq.pop() {
            if u == target {
                return vec![d, p as i64];
            }
            let c = cost[u] as usize;
            if d > dist[u][p] || p < c {
                continue;
            }
            p -= c;
            for &(v, t) in &g[u] {
                let nd = d + t;
                if nd < dist[v][p] {
                    dist[v][p] = nd;
                    pq.push((Reverse(nd), p, v));
                }
            }
        }

        vec![-1, -1]
    }
}
