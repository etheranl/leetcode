// @desc see:https://leetcode.com/problems/distinct-gate-paths-to-lca/description/

impl Solution {
    pub fn distinct_paths(
        n: i32,
        parent: Vec<i32>,
        gates: Vec<Vec<i32>>,
        queries: Vec<Vec<i32>>,
    ) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let mut adj = vec![Vec::new(); n];
        for (u, &p) in parent.iter().enumerate() {
            if p != -1 {
                adj[p as usize].push(u);
            }
        }

        let mut depth = vec![0usize; n];
        let mut stk = vec![0usize];
        while let Some(u) = stk.pop() {
            let d = depth[u] + 1;
            for &v in &adj[u] {
                depth[v] = d;
                stk.push(v);
            }
        }

        let log = if n <= 1 {
            1
        } else {
            (usize::BITS - (n - 1).leading_zeros()) as usize
        };
        let total_size = log * n;
        let mut par = vec![-1i32; total_size];
        let mut c_bb = vec![0i64; total_size];
        let mut c_br = vec![0i64; total_size];
        let mut c_rb = vec![0i64; total_size];
        let mut c_rr = vec![0i64; total_size];

        for u in 0..n {
            par[u] = parent[u];
            let g = &gates[u];
            c_bb[u] = (g[1] as i64) % MOD;
            c_br[u] = (g[2] as i64) % MOD;
            c_rb[u] = (g[2] as i64) % MOD;
            c_rr[u] = (g[0] as i64) % MOD;
        }

        for k in 1..log {
            let prev_off = (k - 1) * n;
            let cur_off = k * n;
            for u in 0..n {
                let p = par[prev_off + u];
                if p == -1 {
                    continue;
                }
                let p_us = p as usize;
                par[cur_off + u] = par[prev_off + p_us];
                let i1 = prev_off + u;
                let i2 = prev_off + p_us;
                let (x_bb, x_br, x_rb, x_rr) = (c_bb[i1], c_br[i1], c_rb[i1], c_rr[i1]);
                let (y_bb, y_br, y_rb, y_rr) = (c_bb[i2], c_br[i2], c_rb[i2], c_rr[i2]);
                c_bb[cur_off + u] = (x_bb * y_bb + x_br * y_rb) % MOD;
                c_br[cur_off + u] = (x_bb * y_br + x_br * y_rr) % MOD;
                c_rb[cur_off + u] = (x_rb * y_bb + x_rr * y_rb) % MOD;
                c_rr[cur_off + u] = (x_rb * y_br + x_rr * y_rr) % MOD;
            }
        }

        let lca = |mut a: usize, mut b: usize| -> usize {
            if depth[a] < depth[b] {
                std::mem::swap(&mut a, &mut b);
            }
            let mut d = depth[a] - depth[b];
            let mut k = 0;
            while d > 0 {
                if d & 1 == 1 {
                    a = par[k * n + a] as usize;
                }
                k += 1;
                d >>= 1;
            }
            if a == b {
                return a;
            }
            for k in (0..log).rev() {
                let off = k * n;
                if par[off + a] != par[off + b] {
                    a = par[off + a] as usize;
                    b = par[off + b] as usize;
                }
            }
            par[a] as usize
        };

        let count = |mut u: usize, card: i32, t: usize| -> i64 {
            if u == t {
                return 1;
            }
            let mut d = depth[u] - depth[t];
            let mut b = if card == 0 { 1i64 } else { 0i64 };
            let mut r = if card == 1 { 1i64 } else { 0i64 };
            let mut k = 0;
            while d > 0 {
                if d & 1 == 1 {
                    let idx = k * n + u;
                    let nb = (b * c_bb[idx] + r * c_rb[idx]) % MOD;
                    let nr = (b * c_br[idx] + r * c_rr[idx]) % MOD;
                    b = nb;
                    r = nr;
                    u = par[idx] as usize;
                }
                k += 1;
                d >>= 1;
            }
            (b + r) % MOD
        };

        let mut result = 0i32;
        for q in queries {
            let u = q[0] as usize;
            let v = q[2] as usize;
            let l = lca(u, v);
            let ways = (count(u, q[1], l) * count(v, q[3], l)) % MOD;
            result ^= ways as i32;
        }
        result
    }
}
