// @desc see:https://leetcode.com/problems/find-number-of-coins-to-place-in-tree-nodes/description/

impl Solution {
    pub fn placed_coins(edges: Vec<Vec<i32>>, cost: Vec<i32>) -> Vec<i64> {
        let n = cost.len();
        let mut g = vec![vec![]; n];
        for e in edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
        }
        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stack = vec![0usize];
        while let Some(u) = stack.pop() {
            order.push(u);
            for &v in &g[u] {
                if v != parent[u] {
                    parent[v] = u;
                    stack.push(v);
                }
            }
        }
        let mut ans = vec![1i64; n];
        let mut sub: Vec<Vec<i32>> = vec![Vec::new(); n];
        for u in order.into_iter().rev() {
            let mut res = vec![cost[u]];
            for &v in &g[u] {
                if v != parent[u] {
                    res.extend(sub[v].iter().copied());
                    sub[v] = Vec::new();
                }
            }
            res.sort_unstable();
            let m = res.len();
            if m >= 3 {
                let x = res[m - 1] as i64 * res[m - 2] as i64 * res[m - 3] as i64;
                let y = res[0] as i64 * res[1] as i64 * res[m - 1] as i64;
                ans[u] = 0.max(x).max(y);
            }
            if m > 5 {
                res = vec![res[0], res[1], res[m - 3], res[m - 2], res[m - 1]];
            }
            sub[u] = res;
        }
        ans
    }
}
