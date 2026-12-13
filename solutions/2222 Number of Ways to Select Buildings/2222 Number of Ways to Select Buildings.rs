// @desc see:https://leetcode.com/problems/number-of-ways-to-select-buildings/description/

impl Solution {
    pub fn number_of_ways(s: String) -> i64 {
        let mut zero = 0_u32;
        let mut one_zero = 0_u32;
        let mut one = 0_u32;
        let mut zero_one = 0_u32;

        s.into_bytes().into_iter().fold(0_u64, |result, c| {
            result
                + u64::from(if c == b'0' {
                    zero += 1;
                    one_zero += one;

                    zero_one
                } else {
                    one += 1;
                    zero_one += zero;

                    one_zero
                })
        }) as _
    }
}
