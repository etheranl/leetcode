// @desc see:https://leetcode.com/problems/direction-assignments-with-exactly-k-visible-people/description/

impl Solution {
    pub fn count_visible_people(n: i32, _pos: i32, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let m = (n - 1) as i64;
        let k = k as i64;
        if k < 0 || k > m {
            return 0;
        }
        let k = k.min(m - k);
        let mut num = 1i64;
        let mut den = 1i64;
        for i in 0..k {
            num = num * (m - i) % MOD;
            den = den * (i + 1) % MOD;
        }
        let mut exp = MOD - 2;
        let mut base = den;
        let mut inv = 1i64;
        while exp > 0 {
            if exp & 1 == 1 {
                inv = inv * base % MOD;
            }
            base = base * base % MOD;
            exp >>= 1;
        }
        (2 * num % MOD * inv % MOD) as i32
    }
}
