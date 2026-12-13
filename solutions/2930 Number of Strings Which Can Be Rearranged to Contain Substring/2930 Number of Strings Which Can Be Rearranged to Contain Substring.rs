// @desc see:https://leetcode.com/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/description/

impl Solution {
    pub fn string_count(n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut dp = [[[0i64; 2]; 3]; 2];
        dp[1][2][1] = 1;
        for _ in 0..n {
            let mut next = [[[0i64; 2]; 3]; 2];
            for l in 0..2 {
                for e in 0..3 {
                    for t in 0..2 {
                        let a = dp[l][e][t] * 23 % MOD;
                        let b = dp[1.min(l + 1)][e][t];
                        let c = dp[l][2.min(e + 1)][t];
                        let d = dp[l][e][1.min(t + 1)];
                        next[l][e][t] = (a + b + c + d) % MOD;
                    }
                }
            }
            dp = next;
        }
        dp[0][0][0] as i32
    }
}
