// @desc see:https://leetcode.com/problems/count-good-strings/description/

impl Solution {
    pub fn count_good_strings(n: i64) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut k = n;
        let (mut r00, mut r01, mut r10, mut r11) = (1i64, 0i64, 0i64, 1i64);
        let (mut a00, mut a01, mut a10, mut a11) = (1i64, 1i64, 1i64, 0i64);

        while k > 0 {
            if (k & 1) != 0 {
                let n00 = (r00 * a00 + r01 * a10) % MOD;
                let n01 = (r00 * a01 + r01 * a11) % MOD;
                let n10 = (r10 * a00 + r11 * a10) % MOD;
                let n11 = (r10 * a01 + r11 * a11) % MOD;
                r00 = n00;
                r01 = n01;
                r10 = n10;
                r11 = n11;
            }
            let n00 = (a00 * a00 + a01 * a10) % MOD;
            let n01 = (a00 * a01 + a01 * a11) % MOD;
            let n10 = (a10 * a00 + a11 * a10) % MOD;
            let n11 = (a10 * a01 + a11 * a11) % MOD;
            a00 = n00;
            a01 = n01;
            a10 = n10;
            a11 = n11;
            k >>= 1;
        }

        ((2 * r01) % MOD) as i32
    }
}
