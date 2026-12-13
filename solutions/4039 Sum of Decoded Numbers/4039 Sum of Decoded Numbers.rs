// @desc see:https://leetcode.com/problems/sum-of-decoded-numbers/description/

impl Solution {
    fn mod_pow(mut x: i64, mut y: i64, m: i64) -> i64 {
        let mut res = 1_i64;
        x %= m;
        while y > 0 {
            if y & 1 != 0 {
                res = res * x % m;
            }
            x = x * x % m;
            y >>= 1;
        }
        res
    }

    pub fn sum_decoded(nums: Vec<i64>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut ans = 0_i64;
        for v in nums {
            let d = v / 10;
            let w = (v % 10) as usize;
            let s = d.to_string();
            let x: i64 = s[..w].parse().unwrap();
            let y: i64 = s[w..].parse().unwrap();
            ans = (ans + Self::mod_pow(x, y, MOD)) % MOD;
        }
        ans as i32
    }
}
