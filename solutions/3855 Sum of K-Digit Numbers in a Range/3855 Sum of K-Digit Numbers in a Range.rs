// @desc see:https://leetcode.com/problems/sum-of-k-digit-numbers-in-a-range/description/

impl Solution {
    pub fn sum_of_numbers(l: i32, r: i32, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn qpow(mut a: i64, mut n: i64) -> i64 {
            a %= MOD;
            let mut ans = 1i64;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        }

        let n = (r - l + 1) as i64;
        let sum = (l as i64 + r as i64) * n / 2 % MOD;
        let part1 = qpow(n, (k - 1) as i64);
        let part2 = (qpow(10, k as i64) - 1 + MOD) % MOD;
        let inv9 = qpow(9, MOD - 2);

        (sum * part1 % MOD * part2 % MOD * inv9 % MOD) as i32
    }
}
