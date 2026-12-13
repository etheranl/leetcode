// @desc see:https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/

impl Solution {
    pub fn count_valid_subsets(parent: Vec<i32>, nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = parent.len();
        let k_us = k as usize;
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            g[parent[i] as usize].push(i);
        }

        fn dfs(x: usize, g: &[Vec<usize>], nums: &[i32], k: usize) -> (Vec<i64>, Vec<i64>) {
            let mut f0 = vec![0i64; k];
            let mut f1 = vec![0i64; k];
            f0[0] = 1;
            f1[(nums[x] as usize) % k] = 1;

            for &y in &g[x] {
                let (fy0, fy1) = dfs(y, g, nums, k);

                let mut nf0 = vec![0i64; k];
                for i in 0..k {
                    let v = (fy0[i] + fy1[i]) % MOD;
                    if v == 0 {
                        continue;
                    }
                    for j in 0..k {
                        let s = (i + j) % k;
                        nf0[s] = (nf0[s] + v * f0[j]) % MOD;
                    }
                }

                let mut nf1 = vec![0i64; k];
                for i in 0..k {
                    let v = fy0[i];
                    if v == 0 {
                        continue;
                    }
                    for j in 0..k {
                        let s = (i + j) % k;
                        nf1[s] = (nf1[s] + v * f1[j]) % MOD;
                    }
                }

                f0 = nf0;
                f1 = nf1;
            }

            (f0, f1)
        }

        let (f0, f1) = dfs(0, &g, &nums, k_us);
        ((f0[0] + f1[0] - 1 + MOD) % MOD) as i32
    }
}
