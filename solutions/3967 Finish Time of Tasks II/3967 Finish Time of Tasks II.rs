// @desc see:https://leetcode.com/problems/finish-time-of-tasks-ii/description/

impl Solution {
    pub fn finish_time(n: i32, edges: Vec<Vec<i32>>, base_time: Vec<i32>) -> i64 {
        let n_us = n as usize;
        let mut adj = vec![Vec::new(); n_us];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            adj[u].push(v);
            adj[v].push(u);
        }

        let mut parent = vec![usize::MAX; n_us];
        let mut order = Vec::with_capacity(n_us);
        order.push(0);
        let mut head = 0;
        while head < order.len() {
            let u = order[head];
            head += 1;
            for &v in &adj[u] {
                if v == parent[u] {
                    continue;
                }
                parent[v] = u;
                order.push(v);
            }
        }

        let mut dp = vec![0i64; n_us];
        for &u in order.iter().rev() {
            let p = parent[u];
            let mut mx: Option<i64> = None;
            let mut mn: Option<i64> = None;
            for &v in &adj[u] {
                if v == p {
                    continue;
                }
                let val = dp[v];
                mx = Some(mx.map_or(val, |m| m.max(val)));
                mn = Some(mn.map_or(val, |m| m.min(val)));
            }
            dp[u] = mx.map_or(0, |m| 2 * m - mn.unwrap()) + base_time[u] as i64;
        }

        let mut result: Option<i64> = None;
        let mut up = vec![0i64; n_us];
        for &u in &order {
            let p = parent[u];
            let mut mx1: Option<i64> = None;
            let mut mx2: Option<i64> = None;
            let mut mn1: Option<i64> = None;
            let mut mn2: Option<i64> = None;
            for &v in &adj[u] {
                let x = if v != p { dp[v] } else { up[u] };
                if mx1.is_none_or(|m| x > m) {
                    mx2 = mx1;
                    mx1 = Some(x);
                } else if mx2.is_none_or(|m| x > m) {
                    mx2 = Some(x);
                }
                if mn1.is_none_or(|m| x < m) {
                    mn2 = mn1;
                    mn1 = Some(x);
                } else if mn2.is_none_or(|m| x < m) {
                    mn2 = Some(x);
                }
            }
            let base = base_time[u] as i64;
            let total = mx1.map_or(0, |m| 2 * m - mn1.unwrap()) + base;
            result = Some(result.map_or(total, |r| r.min(total)));

            for &v in &adj[u] {
                if v == p {
                    continue;
                }
                let dv = dp[v];
                let mx = if mx1 != Some(dv) { mx1 } else { mx2 };
                let mn = if mn1 != Some(dv) { mn1 } else { mn2 };
                up[v] = mx.map_or(0, |m| 2 * m - mn.unwrap()) + base;
            }
        }

        result.unwrap_or(0)
    }
}
