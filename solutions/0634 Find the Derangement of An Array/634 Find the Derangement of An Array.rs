// @desc see:https://leetcode.com/problems/find-the-derangement-of-an-array/description/

impl Solution {
    pub fn find_derangement(n: i32) -> i32 {
        let n = n as usize;
        let mut dp = vec![0; n + 1];
        dp[0] = 1;
        dp[1] = 0;
        for i in 2..=n {
            dp[i] = (i - 1) * (dp[i - 1] + dp[i - 2]) % 1_000_000_007;
        }
        dp[n] as i32
    }
}
