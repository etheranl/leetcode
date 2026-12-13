// @desc see:https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn interaction_costs(n: i32, edges: Vec<Vec<i32>>, group: Vec<i32>) -> i64 {
        let n = n as usize;
        let mut adj = vec![Vec::new(); n];
        for e in &edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            adj[u].push(v);
            adj[v].push(u);
        }

        let mut total = vec![0i64; n + 1];
        for &g in &group {
            total[g as usize] += 1;
        }

        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stk = vec![0usize];
        while let Some(u) = stk.pop() {
            order.push(u);
            let p = parent[u];
            for &v in &adj[u] {
                if v != p {
                    parent[v] = u;
                    stk.push(v);
                }
            }
        }

        let mut cnt: Vec<HashMap<i32, i64>> = vec![HashMap::new(); n];
        let mut cnt2 = vec![0i64; n];
        let mut result = 0i64;

        for &u in order.iter().rev() {
            let g0 = group[u];
            let mut mp = HashMap::new();
            mp.insert(g0, 1i64);
            let mut sum = total[g0 as usize] - 1;
            let p = parent[u];

            for &v in &adj[u] {
                if v == p {
                    continue;
                }
                let mut child_mp = std::mem::take(&mut cnt[v]);
                let mut child_sum = cnt2[v];
                if mp.len() < child_mp.len() {
                    std::mem::swap(&mut mp, &mut child_mp);
                    std::mem::swap(&mut sum, &mut child_sum);
                }
                for (g, c) in child_mp {
                    let tot = total[g as usize];
                    let entry = mp.entry(g).or_insert(0);
                    let cur = *entry;
                    let nxt = cur + c;
                    sum += nxt * (tot - nxt) - cur * (tot - cur);
                    *entry = nxt;
                }
            }

            cnt[u] = mp;
            cnt2[u] = sum;
            result += sum;
        }

        result
    }
}
