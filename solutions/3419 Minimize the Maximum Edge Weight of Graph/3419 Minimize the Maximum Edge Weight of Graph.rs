// @desc see:https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_max_weight(n: i32, edges: Vec<Vec<i32>>, _threshold: i32) -> i32 {
        let n = n as usize;
        if edges.len() + 1 < n {
            return -1;
        }
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (x, y, w) = (e[0] as usize, e[1] as usize, e[2]);
            g[y].push((x, w));
        }

        let mut dis = vec![i32::MAX; n];
        dis[0] = 0;
        let mut pq = BinaryHeap::new();
        pq.push((Reverse(0i32), 0usize));

        while let Some((Reverse(d), x)) = pq.pop() {
            if d > dis[x] {
                continue;
            }
            for &(y, w) in &g[x] {
                let nd = d.max(w);
                if nd < dis[y] {
                    dis[y] = nd;
                    pq.push((Reverse(nd), y));
                }
            }
        }

        let ans = *dis.iter().max().unwrap();
        if ans == i32::MAX {
            -1
        } else {
            ans
        }
    }
}
