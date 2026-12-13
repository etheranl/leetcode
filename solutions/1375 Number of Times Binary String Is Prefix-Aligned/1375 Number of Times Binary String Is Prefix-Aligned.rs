// @desc see:https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/description/

impl Solution {
    pub fn num_times_all_blue(flips: Vec<i32>) -> i32 {
        let mut max = 0;
        let mut result = 0;

        for (i, flip) in (1..).zip(flips) {
            max = max.max(flip.cast_unsigned());

            result += i32::from(max == i);
        }

        result
    }
}
