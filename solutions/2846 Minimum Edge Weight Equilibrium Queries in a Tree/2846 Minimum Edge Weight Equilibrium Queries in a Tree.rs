// @desc see:https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/description/

use std::collections::VecDeque;

impl Solution {
    pub fn min_operations_queries(
        n: i32,
        edges: Vec<Vec<i32>>,
        queries: Vec<Vec<i32>>,
    ) -> Vec<i32> {
        let n = n as usize;
        let m = (usize::BITS - n.leading_zeros()).max(1) as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, (e[2] - 1) as usize);
            g[u].push((v, w));
            g[v].push((u, w));
        }

        let mut f = vec![vec![0usize; m]; n];
        let mut p = vec![0usize; n];
        let mut cnt = vec![[0i32; 26]; n];
        let mut depth = vec![0i32; n];
        let mut q = VecDeque::from([0usize]);
        while let Some(i) = q.pop_front() {
            f[i][0] = p[i];
            for j in 1..m {
                f[i][j] = f[f[i][j - 1]][j - 1];
            }
            for &(j, w) in &g[i] {
                if j != p[i] {
                    p[j] = i;
                    cnt[j] = cnt[i];
                    cnt[j][w] += 1;
                    depth[j] = depth[i] + 1;
                    q.push_back(j);
                }
            }
        }

        queries
            .into_iter()
            .map(|qq| {
                let (u, v) = (qq[0] as usize, qq[1] as usize);
                let (mut x, mut y) = (u, v);
                if depth[x] < depth[y] {
                    std::mem::swap(&mut x, &mut y);
                }
                for j in (0..m).rev() {
                    if depth[x] - depth[y] >= (1 << j) {
                        x = f[x][j];
                    }
                }
                for j in (0..m).rev() {
                    if f[x][j] != f[y][j] {
                        x = f[x][j];
                        y = f[y][j];
                    }
                }
                if x != y {
                    x = p[x];
                }
                let mx = (0..26)
                    .map(|j| cnt[u][j] + cnt[v][j] - 2 * cnt[x][j])
                    .max()
                    .unwrap_or(0);
                depth[u] + depth[v] - 2 * depth[x] - mx
            })
            .collect()
    }
}
