// @desc see:https://leetcode.com/problems/distance-to-a-cycle-in-undirected-graph/description/

use std::collections::VecDeque;

impl Solution {
    pub fn distance_to_cycle(n: i32, edges: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        let mut deg = vec![0usize; n];
        for e in &edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
            deg[a] += 1;
            deg[b] += 1;
        }
        let mut q = VecDeque::new();
        let mut removed = vec![false; n];
        for i in 0..n {
            if deg[i] == 1 {
                q.push_back(i);
                removed[i] = true;
            }
        }
        let mut f = vec![0usize; n];
        let mut seq = Vec::new();
        while let Some(i) = q.pop_front() {
            seq.push(i);
            for &j in &g[i] {
                if !removed[j] {
                    f[i] = j;
                    deg[j] -= 1;
                    if deg[j] == 1 {
                        removed[j] = true;
                        q.push_back(j);
                    }
                }
            }
        }
        let mut ans = vec![0i32; n];
        for &i in seq.iter().rev() {
            ans[i] = ans[f[i]] + 1;
        }
        ans
    }
}
