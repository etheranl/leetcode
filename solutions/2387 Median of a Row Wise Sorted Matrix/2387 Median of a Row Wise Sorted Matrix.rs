// @desc see:https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/description/

impl Solution {
    pub fn matrix_median(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let target = (m * n + 1) >> 1;
        let mut left = 0i32;
        let mut right = 1_000_010i32;
        while left < right {
            let mid = left + ((right - left) >> 1);
            let cnt: usize = grid
                .iter()
                .map(|row| row.partition_point(|&v| v <= mid))
                .sum();
            if cnt >= target {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        left
    }
}
