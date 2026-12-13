// @desc see:https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/description/

impl Solution {
    pub fn min_cost(n: i32, colors: String, edges: Vec<Vec<i32>>) -> i64 {
        let n = n as usize;
        let cb = colors.as_bytes();
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            adj[u].push(v);
            adj[v].push(u);
        }

        let mut order = Vec::with_capacity(n);
        let mut parent = vec![usize::MAX; n];
        parent[0] = n;
        let mut stk = vec![0usize];
        while let Some(u) = stk.pop() {
            order.push(u);
            for &v in &adj[u] {
                if parent[v] == usize::MAX {
                    parent[v] = u;
                    stk.push(v);
                }
            }
        }

        let mut dp1 = vec![1i64; n];
        let mut dp2 = vec![0i64; n];
        let (mut total, mut mn) = (0i64, 0i64);

        for &u in order.iter().rev() {
            let p = parent[u];
            let mut sz = 1i64;
            let mut delta = 0i64;
            for &v in &adj[u] {
                if v == p {
                    continue;
                }
                sz += dp1[v];
                if dp2[v] < 0 {
                    delta += dp2[v];
                }
            }
            dp1[u] = sz;
            if cb[u] == b'R' {
                total += sz;
                delta -= sz;
            } else {
                delta += sz;
            }
            dp2[u] = delta;
            mn = mn.min(delta);
        }

        total + mn
    }
}
