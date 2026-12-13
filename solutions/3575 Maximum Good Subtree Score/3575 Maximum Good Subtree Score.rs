// @desc see:https://leetcode.com/problems/maximum-good-subtree-score/description/

impl Solution {
    pub fn good_subtree_sum(vals: Vec<i32>, par: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        const STATES: usize = 1 << 10;
        let n = par.len();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            g[par[i] as usize].push(i);
        }

        let mut ans = 0i64;
        fn dfs(x: usize, g: &[Vec<usize>], vals: &[i32], ans: &mut i64) -> Vec<i64> {
            let mut f = vec![0i64; STATES];
            let mut mask = 0usize;
            let mut v = vals[x];
            while v > 0 {
                let d = (v % 10) as usize;
                if ((mask >> d) & 1) != 0 {
                    mask = 0;
                    break;
                }
                mask |= 1 << d;
                v /= 10;
            }
            if mask > 0 {
                f[mask] = vals[x] as i64;
            }

            for &y in &g[x] {
                let fy = dfs(y, g, vals, ans);
                for i in 0..STATES {
                    if fy[i] > f[i] {
                        f[i] = fy[i];
                    }
                }
            }

            for i in 1..STATES {
                let mut sub = i & (i - 1);
                while sub > 0 {
                    let cand = f[sub] + f[i ^ sub];
                    if cand > f[i] {
                        f[i] = cand;
                    }
                    sub = (sub - 1) & i;
                }
            }

            let mx = f.iter().copied().max().unwrap_or(0);
            *ans = (*ans + mx) % MOD;
            f
        }

        dfs(0, &g, &vals, &mut ans);
        ans as i32
    }
}
