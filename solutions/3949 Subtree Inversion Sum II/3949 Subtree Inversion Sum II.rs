// @desc see:https://leetcode.com/problems/subtree-inversion-sum-ii/description/

impl Solution {
    pub fn subtree_inversion_sum(edges: Vec<Vec<i32>>, nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let k_us = k as usize;
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            adj[u].push(v);
            adj[v].push(u);
        }

        let half = k_us >> 1;
        let mut stk = vec![(
            0usize,
            usize::MAX,
            0usize,
            vec![nums[0] as i64; k_us],
            vec![nums[0] as i64; k_us],
        )];

        while let Some(top) = stk.last_mut() {
            let u = top.0;
            let p = top.1;
            while top.2 < adj[u].len() && adj[u][top.2] == p {
                top.2 += 1;
            }
            if top.2 < adj[u].len() {
                let v = adj[u][top.2];
                top.2 += 1;
                stk.push((
                    v,
                    u,
                    0,
                    vec![nums[v] as i64; k_us],
                    vec![nums[v] as i64; k_us],
                ));
            } else {
                let (_, _, _, mut dp1, mut dp2) = stk.pop().unwrap();
                let mx = dp1[0].max(-dp2[k_us - 1]);
                let mn = dp2[0].min(-dp1[k_us - 1]);
                for i in (1..k_us).rev() {
                    dp1[i] = dp1[i - 1];
                    dp2[i] = dp2[i - 1];
                }
                dp1[0] = mx;
                dp2[0] = mn;

                if let Some(parent_top) = stk.last_mut() {
                    let p_dp1 = &mut parent_top.3;
                    let p_dp2 = &mut parent_top.4;
                    for i in 0..half {
                        let j = k_us - 2 - i;
                        p_dp1[i] = (p_dp1[i] + dp1[j]).max(p_dp1[j] + dp1[i]);
                        p_dp2[i] = (p_dp2[i] + dp2[j]).min(p_dp2[j] + dp2[i]);
                    }
                    for i in half..k_us {
                        p_dp1[i] += dp1[i];
                        p_dp2[i] += dp2[i];
                    }
                    for i in (0..k_us - 1).rev() {
                        p_dp1[i] = p_dp1[i].max(p_dp1[i + 1]);
                        p_dp2[i] = p_dp2[i].min(p_dp2[i + 1]);
                    }
                } else {
                    return dp1[0];
                }
            }
        }
        0
    }
}
