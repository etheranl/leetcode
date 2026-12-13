// @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/description/

impl Solution {
    pub fn min_cost(m: i32, n: i32, wait_cost: Vec<Vec<i32>>) -> i64 {
        let m = m as usize;
        let n = n as usize;
        let mut dp = vec![i64::MAX; n];
        for i in 0..m {
            for j in 0..n {
                let mut prev = if i == 0 && j == 0 { 0 } else { i64::MAX };
                if i > 0 {
                    prev = prev.min(dp[j]);
                }
                if j > 0 {
                    prev = prev.min(dp[j - 1]);
                }
                let wait = if (i == 0 && j == 0) || (i == m - 1 && j == n - 1) {
                    0
                } else {
                    wait_cost[i][j] as i64
                };
                dp[j] = prev + wait + ((i + 1) * (j + 1)) as i64;
            }
        }
        dp[n - 1]
    }
}
