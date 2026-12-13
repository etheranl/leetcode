// @desc see:https://leetcode.com/problems/earliest-time-to-finish-one-task/description/

impl Solution {
    pub fn earliest_time(tasks: Vec<Vec<i32>>) -> i32 {
        tasks.iter().map(|task| task.iter().sum()).min().unwrap()
    }
}
