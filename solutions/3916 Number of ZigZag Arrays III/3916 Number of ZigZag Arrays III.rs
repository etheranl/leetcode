// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-iii/description/

impl Solution {
    pub fn zig_zag_arrays(n: i32, l: i32, r: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        let eval_f = |x: usize, n: usize| -> i64 {
            let mut dp = vec![0_i64; x];
            let mut next = vec![0_i64; x];
            for i in 0..x {
                dp[i] = i as i64;
            }
            for _ in 0..n.saturating_sub(2) {
                next[0] = 0;
                for i in 0..x.saturating_sub(1) {
                    let mut v = next[i] + dp[x - 1 - i];
                    if v >= MOD {
                        v -= MOD;
                    }
                    next[i + 1] = v;
                }
                std::mem::swap(&mut dp, &mut next);
            }
            let mut total = 0_i64;
            for &val in &dp {
                total += val;
                if total >= MOD {
                    total -= MOD;
                }
            }
            (total * 2) % MOD
        };

        let n_usize = n as usize;
        let m = r as i64 - l as i64 + 1;
        if m <= (n_usize + 1) as i64 {
            return eval_f(m as usize, n_usize) as i32;
        }

        let mut inv = vec![1_i64; n_usize + 1];
        let mut inv_fact = vec![1_i64; n_usize + 1];
        for i in 2..=n_usize {
            inv[i] = (MOD - MOD / i as i64) * inv[(MOD % i as i64) as usize] % MOD;
            inv_fact[i] = inv_fact[i - 1] * inv[i] % MOD;
        }

        let mut prefix = vec![1_i64; n_usize + 2];
        for i in 0..=n_usize {
            prefix[i + 1] = prefix[i] * ((m - 1 - i as i64) % MOD) % MOD;
        }
        let mut suffix = vec![1_i64; n_usize + 2];
        for i in (0..=n_usize).rev() {
            suffix[i] = suffix[i + 1] * ((m - 1 - i as i64) % MOD) % MOD;
        }

        let mut ans = 0_i64;
        for i in 0..=n_usize {
            let y = eval_f(i + 1, n_usize);
            if y == 0 {
                continue;
            }
            let mut term = y * prefix[i] % MOD * suffix[i + 1] % MOD;
            term = term * inv_fact[i] % MOD * inv_fact[n_usize - i] % MOD;
            if (n_usize - i) & 1 == 1 {
                ans = (ans + MOD - term) % MOD;
            } else {
                ans = (ans + term) % MOD;
            }
        }
        ans as i32
    }
}
