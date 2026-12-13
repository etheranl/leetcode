// @desc see:https://leetcode.com/problems/minimize-maximum-value-in-a-grid/description/

impl Solution {
    pub fn min_score(grid: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let m = grid.len();
        let n = grid[0].len();
        let mut nums = Vec::with_capacity(m * n);
        for (i, row) in grid.iter().enumerate() {
            for (j, &v) in row.iter().enumerate() {
                nums.push((v, i, j));
            }
        }
        nums.sort_unstable_by_key(|x| x.0);
        let mut row_max = vec![0i32; m];
        let mut col_max = vec![0i32; n];
        let mut ans = vec![vec![0i32; n]; m];
        for (_, i, j) in nums {
            let val = row_max[i].max(col_max[j]) + 1;
            ans[i][j] = val;
            row_max[i] = val;
            col_max[j] = val;
        }
        ans
    }
}
