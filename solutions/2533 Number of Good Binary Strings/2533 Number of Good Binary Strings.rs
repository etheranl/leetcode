// @desc see:https://leetcode.com/problems/number-of-good-binary-strings/description/

impl Solution {
    pub fn good_binary_strings(
        min_length: i32,
        max_length: i32,
        one_group: i32,
        zero_group: i32,
    ) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let min_len = min_length as usize;
        let max_len = max_length as usize;
        let one_g = one_group as usize;
        let zero_g = zero_group as usize;
        let mut f = vec![0i64; max_len + 1];
        f[0] = 1;
        for i in 1..=max_len {
            if i >= one_g {
                f[i] += f[i - one_g];
            }
            if i >= zero_g {
                f[i] += f[i - zero_g];
            }
            f[i] %= MOD;
        }
        let mut ans = 0i64;
        for &v in &f[min_len..] {
            ans = (ans + v) % MOD;
        }
        ans as i32
    }
}
