// @desc see:https://leetcode.com/problems/right-triangles/description/

impl Solution {
    pub fn number_of_right_triangles(grid: Vec<Vec<i32>>) -> i64 {
        let (m, n) = (grid.len(), grid[0].len());
        let mut rows = vec![0i64; m];
        let mut cols = vec![0i64; n];
        for (i, row) in grid.iter().enumerate() {
            for (j, &x) in row.iter().enumerate() {
                rows[i] += x as i64;
                cols[j] += x as i64;
            }
        }
        let mut ans = 0i64;
        for (i, row) in grid.iter().enumerate() {
            for (j, &x) in row.iter().enumerate() {
                if x == 1 {
                    ans += (rows[i] - 1) * (cols[j] - 1);
                }
            }
        }
        ans
    }
}
