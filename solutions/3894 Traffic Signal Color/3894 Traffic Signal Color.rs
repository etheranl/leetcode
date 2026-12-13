// @desc see:https://leetcode.com/problems/traffic-signal-color/description/

impl Solution {
    pub fn traffic_signal(n: i32) -> String {
        (match n {
            0 => "Green",
            30 => "Orange",
            31..=90 => "Red",
            _ => "Invalid",
        })
        .to_string()
    }
}
