// @desc see:https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/description/

impl Solution {
    pub fn consecutive_set_bits(n: i32) -> bool {
        (n & (n >> 1)).cast_unsigned().is_power_of_two()
    }
}
