// @desc see:https://leetcode.com/problems/manhattan-distances-of-all-arrangements-of-pieces/description/

impl Solution {
    pub fn distance_sum(m: i32, n: i32, k: i32) -> i32 {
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

        fn comb(n: i64, r: i64) -> i64 {
            if r > n {
                return 0;
            }
            let r = r.min(n - r);
            let (mut num, mut den) = (1i64, 1i64);
            for i in 0..r {
                num = num * ((n - i) % MOD) % MOD;
                den = den * ((i + 1) % MOD) % MOD;
            }
            num * pow_mod(den, MOD - 2) % MOD
        }

        let mm = m as i128;
        let nn = n as i128;
        let base = (mm * nn * (mm * (nn * nn - 1) + nn * (mm * mm - 1)) / 6) % (MOD as i128);
        ((base as i64) * comb(m as i64 * n as i64 - 2, k as i64 - 2) % MOD) as i32
    }
}
