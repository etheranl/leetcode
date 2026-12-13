// @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_cost(n: i32, prices: Vec<i32>, roads: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut adj = vec![Vec::new(); 2 * n];
        for r in roads {
            let (u, v, c, t) = (r[0] as usize, r[1] as usize, r[2] as i64, r[3] as i64);
            let ret = c * t;
            adj[u].push((v, c));
            adj[v].push((u, c));
            adj[u + n].push((v + n, ret));
            adj[v + n].push((u + n, ret));
        }
        for i in 0..n {
            adj[i].push((i + n, prices[i] as i64));
        }

        let mut best = vec![i64::MAX; 2 * n];
        let mut result = vec![0i32; n];
        let mut heap = BinaryHeap::new();

        for start in 0..n {
            let target = start + n;
            best.fill(i64::MAX);
            best[start] = 0;
            best[target] = prices[start] as i64;
            heap.clear();
            heap.push(Reverse((0_i64, start)));

            while let Some(Reverse((curr, u))) = heap.pop() {
                if curr >= best[target] {
                    break;
                }
                if curr != best[u] {
                    continue;
                }
                for &(v, w) in &adj[u] {
                    let nd = curr + w;
                    if nd < best[v] && nd < best[target] {
                        best[v] = nd;
                        if v != target {
                            heap.push(Reverse((nd, v)));
                        }
                    }
                }
            }
            result[start] = best[target] as i32;
        }
        result
    }
}
