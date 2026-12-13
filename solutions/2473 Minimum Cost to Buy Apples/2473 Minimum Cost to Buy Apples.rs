// @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_cost(n: i32, roads: Vec<Vec<i32>>, apple_cost: Vec<i32>, k: i32) -> Vec<i64> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in &roads {
            let a = e[0] as usize - 1;
            let b = e[1] as usize - 1;
            let c = e[2] as i64;
            g[a].push((b, c));
            g[b].push((a, c));
        }

        let factor = k as i64 + 1;
        let mut dist = vec![i64::MAX; n];
        let mut ans = vec![0i64; n];

        for start in 0..n {
            dist.fill(i64::MAX);
            dist[start] = 0;
            let mut pq = BinaryHeap::new();
            pq.push(Reverse((0i64, start)));
            let mut best = i64::MAX;
            while let Some(Reverse((d, u))) = pq.pop() {
                if d > dist[u] {
                    continue;
                }
                best = best.min(apple_cost[u] as i64 + d * factor);
                for &(v, w) in &g[u] {
                    if dist[v] > d + w {
                        dist[v] = d + w;
                        pq.push(Reverse((dist[v], v)));
                    }
                }
            }
            ans[start] = best;
        }

        ans
    }
}
