// @desc see:https://leetcode.com/problems/longest-line-of-consecutive-one-in-matrix/description/

impl Solution {
    pub fn longest_line(matrix: Vec<Vec<i32>>) -> i32 {
        let n = matrix.len();
        if n == 0 {
            return 0;
        }
        let m = matrix[0].len();
        let mut dp: Vec<Vec<Vec<i32>>> = vec![vec![vec![0; 4]; m]; n];
        let mut res = 0;
        for i in 0..n {
            for j in 0..m {
                if matrix[i][j] == 1 {
                    dp[i][j][0] += 1;
                    dp[i][j][1] += 1;
                    dp[i][j][2] += 1;
                    dp[i][j][3] += 1;
                    if i > 0 {
                        dp[i][j][0] += dp[i - 1][j][0];
                    }
                    if j > 0 {
                        dp[i][j][1] += dp[i][j - 1][1];
                    }
                    if i > 0 && j > 0 {
                        dp[i][j][2] += dp[i - 1][j - 1][2];
                    }
                    if i > 0 && j + 1 < m {
                        dp[i][j][3] += dp[i - 1][j + 1][3];
                    }
                    res = res.max(*dp[i][j].iter().max().unwrap());
                }
            }
        }
        res
    }
}
