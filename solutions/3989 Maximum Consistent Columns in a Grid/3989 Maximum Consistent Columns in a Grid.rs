// @desc see:https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/description/

impl Solution {
    pub fn max_consistent_columns(grid: Vec<Vec<i32>>, limit: i32) -> i32 {
        let n = grid[0].len();
        let limit = limit as i64;
        let mut f = vec![0i32; n];
        let mut ans = 0i32;

        for i in 0..n {
            for j in (0..i).rev() {
                if f[j] <= f[i] {
                    continue;
                }
                if grid.iter().all(|row| (row[i] as i64 - row[j] as i64).abs() <= limit) {
                    f[i] = f[j];
                }
            }
            f[i] += 1;
            ans = ans.max(f[i]);
        }

        ans
    }
}
