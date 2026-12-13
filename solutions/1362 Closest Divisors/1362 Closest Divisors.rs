// @desc see:https://leetcode.com/problems/closest-divisors/description/

use std::num::NonZeroU32;

impl Solution {
    pub fn closest_divisors(num: i32) -> Vec<i32> {
        let num = num.cast_unsigned();
        let num_1 = num + 1;
        let num_2 = num + 2;
        let mut lhs = num_2.isqrt();

        loop {
            let non_zero_lhs = NonZeroU32::new(lhs).unwrap();

            let num = if num_1 % non_zero_lhs == 0 {
                num_1
            } else if num_2 % non_zero_lhs == 0 {
                num_2
            } else {
                lhs -= 1;

                continue;
            };

            return vec![non_zero_lhs.get() as _, (num / non_zero_lhs) as _];
        }
    }
}
