// @desc see:https://leetcode.com/problems/calculate-delayed-arrival-time/description/

impl Solution {
    pub fn find_delayed_arrival_time(arrival_time: i32, delayed_time: i32) -> i32 {
        (arrival_time + delayed_time) % 24
    }
}
