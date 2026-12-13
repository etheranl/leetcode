// @desc see:https://leetcode.com/problems/number-of-employees-who-met-the-target/description/

impl Solution {
    pub fn number_of_employees_who_met_target(hours: Vec<i32>, target: i32) -> i32 {
        hours.iter().filter(|&x| *x >= target).count() as i32
    }
}
