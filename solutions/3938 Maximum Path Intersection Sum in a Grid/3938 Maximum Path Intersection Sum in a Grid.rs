// @desc see:https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/description/

impl Solution {
    pub fn max_score(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut result = i64::MIN;

        if n >= 2 {
            for row in &grid {
                let mut curr = row[0] as i64 + row[1] as i64;
                result = result.max(curr);
                for j in 2..n {
                    curr = curr.max(row[j - 1] as i64) + row[j] as i64;
                    result = result.max(curr);
                }
            }
        }

        if m >= 2 {
            for j in 0..n {
                let mut curr = grid[0][j] as i64 + grid[1][j] as i64;
                result = result.max(curr);
                for i in 2..m {
                    curr = curr.max(grid[i - 1][j] as i64) + grid[i][j] as i64;
                    result = result.max(curr);
                }
            }
        }

        for i in 1..m.saturating_sub(1) {
            for j in 1..n.saturating_sub(1) {
                result = result.max(grid[i][j] as i64);
            }
        }

        result as i32
    }
}
