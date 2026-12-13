// @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-i/description/

impl Solution {
    pub fn min_cost(m: i32, n: i32) -> i32 {
        match (m, n) {
            (1, 1) => 1,
            (1, 2) | (2, 1) => 3,
            _ => -1,
        }
    }
}
