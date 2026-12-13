// @desc see:https://leetcode.com/problems/maximize-sum-of-weights-after-edge-removals/description/

impl Solution {
    pub fn maximize_sum_of_weights(edges: Vec<Vec<i32>>, k: i32) -> i64 {
        let n = edges.len() + 1;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            let w = e[2] as i64;
            g[u].push((v, w));
            g[v].push((u, w));
        }

        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stack = vec![0usize];
        while let Some(u) = stack.pop() {
            order.push(u);
            for &(v, _) in &g[u] {
                if v != parent[u] {
                    parent[v] = u;
                    stack.push(v);
                }
            }
        }

        let k = k as usize;
        let mut dp0 = vec![0i64; n];
        let mut dp1 = vec![0i64; n];
        for &u in order.iter().rev() {
            let mut s = 0i64;
            let mut t = Vec::new();
            for &(v, w) in &g[u] {
                if v == parent[u] {
                    continue;
                }
                s += dp0[v];
                let d = w + dp1[v] - dp0[v];
                if d > 0 {
                    t.push(d);
                }
            }
            t.sort_unstable_by(|a, b| b.cmp(a));
            for &d in t.iter().take(k - 1) {
                s += d;
            }
            let s2 = s;
            if t.len() >= k {
                s += t[k - 1];
            }
            dp0[u] = s;
            dp1[u] = s2;
        }

        dp0[0].max(dp1[0])
    }
}
