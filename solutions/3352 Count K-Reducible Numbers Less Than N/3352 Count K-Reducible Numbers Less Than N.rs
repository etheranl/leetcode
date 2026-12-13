// @desc see:https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/description/

impl Solution {
    pub fn count_k_reducible_numbers(s: String, k: i32) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut cnt = vec![0i32; n];
        for i in 2..n {
            cnt[i] = cnt[i.count_ones() as usize] + 1;
        }

        let mut dp = vec![0i32; n];
        let mut curr = 0usize;
        for (i, &b) in bytes.iter().enumerate() {
            for j in (0..i).rev() {
                let val = dp[j + 1] + dp[j];
                dp[j + 1] = if val >= MOD { val - MOD } else { val };
            }
            if b == b'1' {
                dp[curr] += 1;
                if dp[curr] >= MOD {
                    dp[curr] -= MOD;
                }
                curr += 1;
            }
        }

        let mut res = 0i32;
        for i in 1..n {
            if cnt[i] < k {
                res += dp[i];
                if res >= MOD {
                    res -= MOD;
                }
            }
        }
        res
    }
}
