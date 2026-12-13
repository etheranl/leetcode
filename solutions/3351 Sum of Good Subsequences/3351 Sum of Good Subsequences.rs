// @desc see:https://leetcode.com/problems/sum-of-good-subsequences/description/

impl Solution {
    pub fn sum_of_good_subsequences(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mx = *nums.iter().max().unwrap_or(&0) as usize;
        let mut f = vec![0i64; mx + 1];
        let mut g = vec![0i64; mx + 1];

        for x in nums {
            let xu = x as usize;
            let x64 = x as i64;
            f[xu] = (f[xu] + x64) % MOD;
            g[xu] = (g[xu] + 1) % MOD;

            if xu > 0 {
                f[xu] = (f[xu] + f[xu - 1] + g[xu - 1] * x64) % MOD;
                g[xu] = (g[xu] + g[xu - 1]) % MOD;
            }
            if xu + 1 <= mx {
                f[xu] = (f[xu] + f[xu + 1] + g[xu + 1] * x64) % MOD;
                g[xu] = (g[xu] + g[xu + 1]) % MOD;
            }
        }

        let mut ans = 0i64;
        for v in f {
            ans = (ans + v) % MOD;
        }
        ans as i32
    }
}
