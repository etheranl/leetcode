// @desc see:https://leetcode.com/problems/count-the-number-of-good-subsequences/description/

impl Solution {
    pub fn count_good_subsequences(s: String) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn mod_pow(mut a: i64, mut e: i64) -> i64 {
            let mut res = 1;
            while e > 0 {
                if e & 1 == 1 {
                    res = res * a % MOD;
                }
                a = a * a % MOD;
                e >>= 1;
            }
            res
        }

        let mut cnt = [0usize; 26];
        for b in s.bytes() {
            cnt[(b - b'a') as usize] += 1;
        }
        let mx = *cnt.iter().max().unwrap_or(&0);
        if mx == 0 {
            return 0;
        }

        let mut fact = vec![1i64; mx + 1];
        for i in 1..=mx {
            fact[i] = fact[i - 1] * (i as i64) % MOD;
        }
        let mut inv_fact = vec![1i64; mx + 1];
        inv_fact[mx] = mod_pow(fact[mx], MOD - 2);
        for i in (1..=mx).rev() {
            inv_fact[i - 1] = inv_fact[i] * (i as i64) % MOD;
        }

        let comb = |n: usize, k: usize| -> i64 {
            fact[n] * inv_fact[k] % MOD * inv_fact[n - k] % MOD
        };

        let mut ans = 0i64;
        for i in 1..=mx {
            let mut x = 1i64;
            for &v in &cnt {
                if v >= i {
                    x = x * (comb(v, i) + 1) % MOD;
                }
            }
            ans = (ans + x - 1 + MOD) % MOD;
        }
        ans as i32
    }
}
