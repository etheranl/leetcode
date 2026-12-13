// @desc see:https://leetcode.com/problems/network-recovery-pathways/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn find_max_path_score(edges: Vec<Vec<i32>>, online: Vec<bool>, k: i64) -> i32 {
        let n = online.len();
        let mut g = vec![Vec::new(); n];
        let mut l = i32::MAX;
        let mut r = i32::MIN;

        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
            if !online[u] || !online[v] {
                continue;
            }
            g[u].push((v, w));
            l = l.min(w);
            r = r.max(w);
        }

        if l > r {
            return if n <= 1 { 0 } else { -1 };
        }

        let check = |mid: i32| -> bool {
            let mut dist = vec![i64::MAX; n];
            dist[0] = 0;
            let mut pq = BinaryHeap::new();
            pq.push(Reverse((0i64, 0usize)));

            while let Some(Reverse((d, u))) = pq.pop() {
                if d > k {
                    return false;
                }
                if u == n - 1 {
                    return true;
                }
                if dist[u] < d {
                    continue;
                }
                for &(v, w) in &g[u] {
                    if w < mid {
                        continue;
                    }
                    let nd = d + w as i64;
                    if nd < dist[v] {
                        dist[v] = nd;
                        pq.push(Reverse((nd, v)));
                    }
                }
            }
            false
        };

        while l < r {
            let mid = l + (r - l + 1) / 2;
            if check(mid) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }

        if check(l) { l } else { -1 }
    }
}
