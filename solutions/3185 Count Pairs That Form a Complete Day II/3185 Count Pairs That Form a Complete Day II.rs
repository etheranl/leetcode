// @desc see:https://leetcode.com/problems/count-pairs-that-form-a-complete-day-ii/description/

impl Solution {
    pub fn count_complete_day_pairs(hours: Vec<i32>) -> i64 {
        let mut counts = [0_u64; 24];
        let mut result = 0;

        for hour in hours {
            let hour = (hour.cast_unsigned() % 24) as usize;

            result += counts[if hour == 0 { 0 } else { 24 - hour }];
            counts[hour] += 1;
        }

        result.cast_signed()
    }
}
