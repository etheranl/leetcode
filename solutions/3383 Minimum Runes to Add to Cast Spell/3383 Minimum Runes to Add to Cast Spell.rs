// @desc see:https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/description/

use std::collections::VecDeque;

impl Solution {
    pub fn min_runes_to_add(
        n: i32,
        crystals: Vec<i32>,
        flow_from: Vec<i32>,
        flow_to: Vec<i32>,
    ) -> i32 {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for i in 0..flow_from.len() {
            g[flow_from[i] as usize].push(flow_to[i] as usize);
        }

        let mut vis = vec![0u8; n];
        let mut q = VecDeque::new();
        for x in crystals {
            let xu = x as usize;
            if vis[xu] != 1 {
                vis[xu] = 1;
                q.push_back(xu);
            }
        }

        let bfs = |vis: &mut [u8], q: &mut VecDeque<usize>| {
            while let Some(a) = q.pop_front() {
                for &b in &g[a] {
                    if vis[b] != 1 {
                        vis[b] = 1;
                        q.push_back(b);
                    }
                }
            }
        };

        bfs(&mut vis, &mut q);

        let mut seq = Vec::new();
        let mut idx = vec![0usize; n];
        let mut stack = Vec::new();
        for start in 0..n {
            if vis[start] != 0 {
                continue;
            }
            vis[start] = 2;
            stack.push(start);
            while let Some(&a) = stack.last() {
                if idx[a] < g[a].len() {
                    let b = g[a][idx[a]];
                    idx[a] += 1;
                    if vis[b] == 0 {
                        vis[b] = 2;
                        stack.push(b);
                    }
                } else {
                    stack.pop();
                    seq.push(a);
                }
            }
        }

        let mut ans = 0;
        for &i in seq.iter().rev() {
            if vis[i] == 2 {
                vis[i] = 1;
                q.push_back(i);
                bfs(&mut vis, &mut q);
                ans += 1;
            }
        }
        ans
    }
}
