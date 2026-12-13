// @desc see:https://leetcode.com/problems/angle-between-hands-of-a-clock/description/

impl Solution {
    pub fn angle_clock(hour: i32, minutes: i32) -> f64 {
        let doubled_result = (60 * hour - 11 * minutes).abs();

        f64::from(doubled_result.min(720 - doubled_result)) / 2.0
    }
}
