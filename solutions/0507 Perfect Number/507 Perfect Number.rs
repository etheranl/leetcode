// @desc see:https://leetcode.com/problems/perfect-number/description/

impl Solution {
    pub fn check_perfect_number(num: i32) -> bool {
        matches!(num, 6 | 28 | 496 | 8128 | 33_550_336)
    }
}
