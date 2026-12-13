// @desc see:https://leetcode.com/problems/number-of-corner-rectangles/description/

impl Solution {
    pub fn count_corner_rectangles(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid[0].len();
        let mut res = 0;
        let mut dp = vec![vec![0; m]; m];
        for row in grid {
            for l in 0..m - 1 {
                if row[l] == 1 {
                    for r in l + 1..m {
                        if row[r] == 1 {
                            res += dp[l][r];
                            dp[l][r] += 1;
                        }
                    }
                }
            }
        }
        res
    }
}
