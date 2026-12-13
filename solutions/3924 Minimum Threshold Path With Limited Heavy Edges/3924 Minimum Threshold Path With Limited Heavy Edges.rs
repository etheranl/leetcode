// @desc see:https://leetcode.com/problems/minimum-threshold-path-with-limited-heavy-edges/description/

use std::collections::VecDeque;

impl Solution {
    pub fn minimum_threshold(
        n: i32,
        edges: Vec<Vec<i32>>,
        source: i32,
        target: i32,
        k: i32,
    ) -> i32 {
        let n = n as usize;
        let source = source as usize;
        let target = target as usize;
        let mut g = vec![Vec::new(); n];
        let mut max_wt = 0;
        for e in edges {
            let (x, y, wt) = (e[0] as usize, e[1] as usize, e[2]);
            g[x].push((y, wt));
            g[y].push((x, wt));
            if wt > max_wt {
                max_wt = wt;
            }
        }

        let mut dis = vec![i32::MAX; n];
        let mut lo = 0;
        let mut hi = max_wt + 1;
        let mut dq = VecDeque::new();

        while lo < hi {
            let threshold = lo + (hi - lo) / 2;
            dis.fill(i32::MAX);
            dis[source] = 0;
            dq.clear();
            dq.push_back((source, 0));

            let mut ok = false;
            while let Some((x, d)) = dq.pop_front() {
                if x == target {
                    ok = true;
                    break;
                }
                if d > dis[x] {
                    continue;
                }
                for &(y, e_wt) in &g[x] {
                    let wt = i32::from(e_wt > threshold);
                    let new_dis = d + wt;
                    if new_dis < dis[y] && new_dis <= k {
                        dis[y] = new_dis;
                        if wt == 0 {
                            dq.push_front((y, new_dis));
                        } else {
                            dq.push_back((y, new_dis));
                        }
                    }
                }
            }

            if ok {
                hi = threshold;
            } else {
                lo = threshold + 1;
            }
        }

        if lo > max_wt {
            -1
        } else {
            lo
        }
    }
}
