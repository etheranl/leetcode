// @desc see:https://leetcode.com/problems/remove-covered-intervals/description/

use std::cmp::Reverse;

impl Solution {
    pub fn remove_covered_intervals(intervals: Vec<Vec<i32>>) -> i32 {
        let mut sorted_intervals = intervals
            .iter()
            .map(|interval| {
                let [left, right] = interval.as_slice().try_into().unwrap();

                (left.cast_unsigned(), right.cast_unsigned())
            })
            .collect::<Vec<_>>();

        drop(intervals);

        sorted_intervals.sort_unstable_by_key(|&(left, right)| (left, Reverse(right)));

        let mut max = 0;
        let mut result = 0;

        for (_, right) in sorted_intervals {
            if right > max {
                max = right;
                result += 1;
            }
        }

        result
    }
}
