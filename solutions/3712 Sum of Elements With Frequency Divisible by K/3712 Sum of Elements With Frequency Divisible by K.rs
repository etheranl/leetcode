// @desc see:https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/description/

use std::num::NonZero;

impl Solution {
    pub fn sum_divisible_by_k(nums: Vec<i32>, k: i32) -> i32 {
        let k = NonZero::new(k.cast_unsigned()).unwrap();
        let mut counts = [0_u32; 100];

        for num in nums {
            counts[num.cast_unsigned() as usize - 1] += 1;
        }

        let mut result = 0;

        (1..).zip(&counts).for_each(|(i, &count)| {
            if count % k == 0 {
                result += i * count;
            }
        });

        result.cast_signed()
    }
}
