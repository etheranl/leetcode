// @desc see:https://leetcode.com/problems/minimum-cost-to-repair-edges-to-traverse-a-graph/description/

use std::collections::VecDeque;

impl Solution {
    pub fn min_cost(n: i32, mut edges: Vec<Vec<i32>>, k: i32) -> i32 {
        let n = n as usize;
        if n <= 1 {
            return 0;
        }
        if edges.is_empty() {
            return -1;
        }
        edges.sort_unstable_by_key(|e| e[2]);

        let check = |idx: usize| -> bool {
            let mut g = vec![Vec::new(); n];
            for e in &edges[..=idx] {
                let (u, v) = (e[0] as usize, e[1] as usize);
                g[u].push(v);
                g[v].push(u);
            }
            let mut vis = vec![false; n];
            vis[0] = true;
            let mut q = VecDeque::new();
            q.push_back((0usize, 0i32));
            while let Some((u, dist)) = q.pop_front() {
                if u == n - 1 {
                    return dist <= k;
                }
                if dist == k {
                    continue;
                }
                for &v in &g[u] {
                    if !vis[v] {
                        vis[v] = true;
                        q.push_back((v, dist + 1));
                    }
                }
            }
            false
        };

        let (mut l, mut r) = (0usize, edges.len() - 1);
        while l < r {
            let mid = (l + r) >> 1;
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if check(l) { edges[l][2] } else { -1 }
    }
}
