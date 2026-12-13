// @desc see:https://leetcode.com/problems/number-of-days-in-a-month/description/

impl Solution {
    pub fn number_of_days(y: i32, m: i32) -> i32 {
        let days = vec![31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if m == 2 {
            if y % 4 == 0 && y % 100 != 0 || y % 400 == 0 {
                1 + days[1]
            } else {
                days[1]
            }
        } else {
            days[m as usize - 1]
        }
    }
}
