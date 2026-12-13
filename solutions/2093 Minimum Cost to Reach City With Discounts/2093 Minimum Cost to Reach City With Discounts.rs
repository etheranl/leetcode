// @desc see:https://leetcode.com/problems/minimum-cost-to-reach-city-with-discounts/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn minimum_cost(n: i32, highways: Vec<Vec<i32>>, discounts: i32) -> i32 {
        let n = n as usize;
        let discounts = discounts as usize;
        let mut graph = vec![Vec::new(); n];
        for h in &highways {
            let (a, b, c) = (h[0] as usize, h[1] as usize, h[2]);
            graph[a].push((b, c));
            graph[b].push((a, c));
        }
        let mut pq = BinaryHeap::new();
        let mut dist = vec![vec![i32::MAX; discounts + 1]; n];
        dist[0][0] = 0;
        pq.push(Reverse((0i32, 0usize, 0usize)));
        while let Some(Reverse((cost, city, used))) = pq.pop() {
            if cost > dist[city][used] {
                continue;
            }
            if city == n - 1 {
                return cost;
            }
            for &(next_city, weight) in &graph[city] {
                if cost + weight < dist[next_city][used] {
                    dist[next_city][used] = cost + weight;
                    pq.push(Reverse((cost + weight, next_city, used)));
                }
                if used < discounts && cost + weight / 2 < dist[next_city][used + 1] {
                    dist[next_city][used + 1] = cost + weight / 2;
                    pq.push(Reverse((cost + weight / 2, next_city, used + 1)));
                }
            }
        }
        -1
    }
}
