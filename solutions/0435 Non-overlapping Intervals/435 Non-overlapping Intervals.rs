// @desc see:https://leetcode.com/problems/non-overlapping-intervals/description/

impl Solution {
    pub fn erase_overlap_intervals(intervals: Vec<Vec<i32>>) -> i32 {
        let mut intervals = intervals;

        intervals.sort_unstable_by_key(|x| x[1]);

        let mut last_finish_time = i32::MIN;

        let k = intervals
            .iter()
            .filter(|x| {
                let r = x[0] >= last_finish_time;

                if r {
                    last_finish_time = x[1];
                }

                r
            })
            .count();

        (intervals.len() - k) as _
    }
}
