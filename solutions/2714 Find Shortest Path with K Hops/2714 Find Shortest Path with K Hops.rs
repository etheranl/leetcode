// @desc see:https://leetcode.com/problems/find-shortest-path-with-k-hops/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn shortest_path_with_hops(
        n: i32,
        edges: Vec<Vec<i32>>,
        s: i32,
        d: i32,
        k: i32,
    ) -> i32 {
        let n = n as usize;
        let k = k as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2] as i64);
            g[u].push((v, w));
            g[v].push((u, w));
        }

        const INF: i64 = i64::MAX / 4;
        let mut dist = vec![vec![INF; k + 1]; n];
        dist[s as usize][0] = 0;

        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0i64, s as usize, 0usize)));

        while let Some(Reverse((dis, u, t))) = pq.pop() {
            if dis > dist[u][t] {
                continue;
            }
            for &(v, w) in &g[u] {
                if t < k && dist[v][t + 1] > dis {
                    dist[v][t + 1] = dis;
                    pq.push(Reverse((dis, v, t + 1)));
                }
                if dist[v][t] > dis + w {
                    dist[v][t] = dis + w;
                    pq.push(Reverse((dis + w, v, t)));
                }
            }
        }
        *dist[d as usize].iter().min().unwrap() as i32
    }
}
