// @desc see:https://leetcode.com/problems/toss-strange-coins/description/

impl Solution {
    pub fn probability_of_heads(prob: Vec<f64>, target: i32) -> f64 {
        let n = prob.len();
        let mut dp = vec![vec![0.0; n + 1]; n + 1];
        dp[0][0] = 1.0;
        for i in 0..n {
            for j in 0..=i {
                dp[i + 1][j + 1] += dp[i][j] * prob[i];
                dp[i + 1][j] += dp[i][j] * (1.0 - prob[i]);
            }
        }
        dp[n][target as usize]
    }
}
