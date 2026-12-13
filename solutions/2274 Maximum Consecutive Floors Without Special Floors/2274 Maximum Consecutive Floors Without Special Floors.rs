// @desc see:https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/description/

impl Solution {
    pub fn max_consecutive(bottom: i32, top: i32, special: Vec<i32>) -> i32 {
        let (bottom, top) = (bottom.cast_unsigned(), top.cast_unsigned());
        let mut special = special.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        special.sort_unstable();

        let mut prev = bottom - 1;
        let mut result = 0;

        for floor in special {
            result = result.max(floor - prev);
            prev = floor;
        }

        (result - 1).max(top - prev) as _
    }
}
