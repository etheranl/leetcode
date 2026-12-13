// @desc see:https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/description/

impl Solution {
    pub fn count_odds(low: i32, high: i32) -> i32 {
        ((high + 1) >> 1) - (low >> 1)
    }
}
