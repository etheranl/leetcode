// @desc see:https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/

impl Solution {
    pub fn min_max_sums(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn pow_mod(mut x: i64, mut e: i64) -> i64 {
            let mut res = 1i64;
            while e > 0 {
                if e & 1 == 1 {
                    res = res * x % MOD;
                }
                x = x * x % MOD;
                e >>= 1;
            }
            res
        }

        let mut nums = nums;
        nums.sort_unstable();
        let n = nums.len();
        let k = k as usize;

        let mut f = vec![1i64; n + 1];
        for i in 1..=n {
            f[i] = f[i - 1] * (i as i64) % MOD;
        }
        let mut inv_f = vec![1i64; n + 1];
        inv_f[n] = pow_mod(f[n], MOD - 2);
        for i in (1..=n).rev() {
            inv_f[i - 1] = inv_f[i] * (i as i64) % MOD;
        }

        let comb = |nn: usize, mm: usize| -> i64 {
            if mm > nn {
                0
            } else {
                f[nn] * inv_f[mm] % MOD * inv_f[nn - mm] % MOD
            }
        };

        let mut ans = 0i64;
        let mut s = 1i64;
        for i in 0..n {
            let pair_sum = (nums[i] as i64 + nums[n - 1 - i] as i64).rem_euclid(MOD);
            ans = (ans + s * pair_sum) % MOD;
            s = (s * 2 - comb(i, k - 1) + MOD) % MOD;
        }
        ans as i32
    }
}
