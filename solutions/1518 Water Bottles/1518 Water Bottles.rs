// @desc see:https://leetcode.com/problems/water-bottles/description/

impl Solution {
    pub fn num_water_bottles(num_bottles: i32, num_exchange: i32) -> i32 {
        (num_bottles * num_exchange - 1) / (num_exchange - 1)
    }
}
