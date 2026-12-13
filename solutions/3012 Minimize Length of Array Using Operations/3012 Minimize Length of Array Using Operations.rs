// @desc see:https://leetcode.com/problems/minimize-length-of-array-using-operations/description/

use std::num::NonZero;

impl Solution {
    pub fn minimum_array_length(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let min = NonZero::new(nums.iter().copied().fold(u32::MAX, u32::min)).unwrap();
        let mut min_count = 0;

        for &num in &nums {
            if num % min != 0 {
                return 1;
            }

            min_count += u32::from(num == min.get());
        }

        min_count.div_ceil(2).cast_signed()
    }
}
