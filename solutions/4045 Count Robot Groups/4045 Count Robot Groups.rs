// @desc see:https://leetcode.com/problems/count-robot-groups/description/

impl Solution {
    pub fn count_groups(position: Vec<i32>, speed: Vec<i32>, distance: i32) -> i32 {
        let n = speed.len();
        let mut mn = speed[n - 1];
        let mut ans = 1;
        for i in (0..n - 1).rev() {
            if speed[i] <= mn && position[i + 1] - position[i] > distance {
                mn = speed[i];
                ans += 1;
            }
        }
        ans
    }
}
