// @desc see:https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/description/

impl Solution {
    pub fn min_increase(n: i32, edges: Vec<Vec<i32>>, cost: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut adj = vec![Vec::new(); n];
        for e in &edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            adj[u].push(v);
            adj[v].push(u);
        }

        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        order.push(0usize);
        let mut head = 0usize;
        while head < order.len() {
            let u = order[head];
            head += 1;
            for &v in &adj[u] {
                if v != parent[u] {
                    parent[v] = u;
                    order.push(v);
                }
            }
        }

        let mut mx = vec![0i64; n];
        let mut ans = (n - 1) as i32;
        for &u in order.iter().rev() {
            let p = parent[u];
            let mut best = -1i64;
            let mut cnt = 0i32;
            for &v in &adj[u] {
                if v == p {
                    continue;
                }
                if mx[v] > best {
                    best = mx[v];
                    cnt = 1;
                } else if mx[v] == best {
                    cnt += 1;
                }
            }
            if best != -1 {
                ans -= cnt;
                mx[u] = best + cost[u] as i64;
            } else {
                mx[u] = cost[u] as i64;
            }
        }

        ans
    }
}
