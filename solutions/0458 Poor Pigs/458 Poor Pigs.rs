// @desc see:https://leetcode.com/problems/poor-pigs/description/

impl Solution {
    pub fn poor_pigs(buckets: i32, minutes_to_die: i32, minutes_to_test: i32) -> i32 {
        let buckets = buckets.cast_unsigned();
        let minutes_to_die = minutes_to_die.cast_unsigned();
        let minutes_to_test = minutes_to_test.cast_unsigned();
        let base = minutes_to_test / minutes_to_die + 1;

        f64::from(buckets).log(f64::from(base)).ceil() as _
    }
}
