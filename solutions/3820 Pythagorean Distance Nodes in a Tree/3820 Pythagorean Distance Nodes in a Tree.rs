// @desc see:https://leetcode.com/problems/pythagorean-distance-nodes-in-a-tree/description/

use std::collections::VecDeque;

impl Solution {
    pub fn special_nodes(n: i32, edges: Vec<Vec<i32>>, x: i32, y: i32, z: i32) -> i32 {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            g[u].push(v);
            g[v].push(u);
        }

        let bfs = |start: usize| -> Vec<i32> {
            let mut dist = vec![i32::MAX; n];
            dist[start] = 0;
            let mut q = VecDeque::new();
            q.push_back(start);
            while let Some(u) = q.pop_front() {
                let d = dist[u] + 1;
                for &v in &g[u] {
                    if dist[v] > d {
                        dist[v] = d;
                        q.push_back(v);
                    }
                }
            }
            dist
        };

        let d1 = bfs(x as usize);
        let d2 = bfs(y as usize);
        let d3 = bfs(z as usize);

        let mut ans = 0;
        for i in 0..n {
            let mut a = [d1[i] as i64, d2[i] as i64, d3[i] as i64];
            a.sort_unstable();
            if a[0] * a[0] + a[1] * a[1] == a[2] * a[2] {
                ans += 1;
            }
        }
        ans
    }
}
