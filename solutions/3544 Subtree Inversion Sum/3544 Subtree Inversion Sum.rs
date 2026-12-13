// @desc see:https://leetcode.com/problems/subtree-inversion-sum/description/

impl Solution {
    pub fn subtree_inversion_sum(edges: Vec<Vec<i32>>, nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let k = k as usize;
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            adj[u].push(v);
            adj[v].push(u);
        }

        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stk = vec![0usize];
        while let Some(u) = stk.pop() {
            order.push(u);
            for &v in &adj[u] {
                if v != parent[u] {
                    parent[v] = u;
                    stk.push(v);
                }
            }
        }

        let mut dp = vec![Vec::<[i64; 2]>::new(); n];
        for u in order.into_iter().rev() {
            let v = nums[u] as i64;
            let mut res = vec![[v, -v]; k];
            let (mut s0, mut s1) = (-v, v);
            for &y in &adj[u] {
                if y == parent[u] {
                    continue;
                }
                let fy = std::mem::take(&mut dp[y]);
                for cd in 0..k {
                    let prev_cd = cd.saturating_sub(1);
                    res[cd][0] += fy[prev_cd][0];
                    res[cd][1] += fy[prev_cd][1];
                }
                s0 += fy[k - 1][1];
                s1 += fy[k - 1][0];
            }
            res[0][0] = res[0][0].max(s0);
            res[0][1] = res[0][1].max(s1);
            dp[u] = res;
        }

        dp[0][0][0]
    }
}
