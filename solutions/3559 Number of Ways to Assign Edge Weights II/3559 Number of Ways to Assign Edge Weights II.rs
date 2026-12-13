// @desc see:https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn assign_edge_weights(edges: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = edges.len() + 1;
        let m = (usize::BITS - n.leading_zeros()) as usize;
        let mut g = vec![Vec::new(); n + 1];
        for e in &edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            g[u].push(v);
            g[v].push(u);
        }

        let mut f = vec![vec![0usize; m]; n + 1];
        let mut p = vec![0usize; n + 1];
        let mut depth = vec![0usize; n + 1];
        let mut q = VecDeque::new();
        q.push_back(1usize);

        while let Some(i) = q.pop_front() {
            f[i][0] = p[i];
            for j in 1..m {
                f[i][j] = f[f[i][j - 1]][j - 1];
            }
            for &j in &g[i] {
                if j != p[i] {
                    p[j] = i;
                    depth[j] = depth[i] + 1;
                    q.push_back(j);
                }
            }
        }

        const MOD: i64 = 1_000_000_007;
        let mut pow2 = vec![0i32; n];
        pow2[0] = 1;
        for i in 1..n {
            pow2[i] = ((pow2[i - 1] as i64 * 2) % MOD) as i32;
        }

        let mut ans = vec![0i32; queries.len()];
        for (idx, qq) in queries.iter().enumerate() {
            let u = qq[0] as usize;
            let v = qq[1] as usize;
            let mut x = u;
            let mut y = v;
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
            let d = depth[u] + depth[v] - 2 * depth[x];
            if d > 0 {
                ans[idx] = pow2[d - 1];
            }
        }

        ans
    }
}
