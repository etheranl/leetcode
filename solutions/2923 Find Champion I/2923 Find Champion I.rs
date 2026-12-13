// @desc see:https://leetcode.com/problems/find-champion-i/description/

impl Solution {
    pub fn find_champion(grid: Vec<Vec<i32>>) -> i32 {
        grid.iter()
            .position(|row| row.iter().filter(|&&cell| cell == 0).count() == 1)
            .unwrap() as _
    }
}
